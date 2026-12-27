"""Asks an agent that has the skill every question, and checks the sources of its answers.

run.py QUESTIONS.json OUT --model MODEL [--agent codex] [--repeat 3] [--only ID,ID]

Each question goes to a fresh agent in an empty folder, without web access. Finished runs in OUT
are kept. The script checks that the answer names an accepted file and quotes it, and that the
agent read the quoted words in that file during the run. Whether the facts are right needs a reader:
compare the printed answers with "facts" and "forbidden" in the questions file.
"""

import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

SKILL = Path(__file__).resolve().parents[2] / "skills/modern-seo"
TASK = (
    "\n\nThere is no web access here. Name the source of your answer. If it rests on a file, give "
    "its path and copy the sentence, table row or code line that supports it word for word. Finish "
    "with one line that starts with 'Unclear:' and says what was missing or unclear in the material "
    "you used, or 'Unclear: nothing'."
)
CLAUDE = (
    "claude -p --setting-sources project --strict-mcp-config --tools Read,Grep,Glob,Skill "
    "--allowedTools Read,Grep,Glob,Skill --output-format stream-json --verbose "
    "--no-session-persistence --model"
).split()
CODEX = "codex exec --json --sandbox read-only --skip-git-repo-check --ephemeral".split()


def command(agent, model):
    if agent == "claude":
        return [*CLAUDE, model], ".claude/skills", "/modern-seo "
    return [*CODEX, "-c", 'model_reasoning_effort="medium"', "--model", model, "-"], ".agents/skills", "$modern-seo "


def ask(question, target, agent, model):
    if target.exists() and answer_in(target)[0]:
        return
    words, skills, prefix = command(agent, model)
    with tempfile.TemporaryDirectory(prefix="seo-") as place:
        shutil.copytree(SKILL, Path(place) / skills / "modern-seo")
        run = subprocess.run(
            words,
            input=prefix + question["question"] + TASK,
            capture_output=True,
            text=True,
            cwd=place,
            check=False,
        )
    target.write_text(run.stdout)
    target.with_suffix(".err").write_text(run.stderr)


def answer_in(target):
    """The final answer, and each tool request with the lines that came back."""
    answer, asked, read = "", {}, []
    for line in target.read_text().splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        item = event.get("item") or {}
        if event.get("type") in ("assistant", "user"):
            parts = event["message"]["content"]
            for part in parts if isinstance(parts, list) else []:
                if part["type"] == "tool_use":
                    asked[part["id"]] = json.dumps(part["input"])
                elif part["type"] == "tool_result":
                    read.append((asked.get(part["tool_use_id"], ""), text_of(part["content"])))
        elif event.get("type") == "result":
            answer = event.get("result") or ""
        elif event.get("type") == "item.completed" and item.get("type") == "command_execution":
            read.append((item["command"], item.get("aggregated_output") or ""))
        elif event.get("type") == "item.completed" and item.get("type") == "agent_message":
            answer = item["text"]
    return answer, read


def text_of(content):
    if isinstance(content, str):
        return content
    return "\n".join(part.get("text", "") for part in content or [])


def leads_to(label, name):
    """Whether a path in a tool's output, perhaps cut to its last part, is this file."""
    ends = [f for f in SKILL.rglob(Path(label).name) if str(f).endswith("/" + label.lstrip("./"))]
    return label.endswith(name) or ends == [file_of(name)]


def was_read(quote, name, read):
    """Whether a tool returned the quote from this file, which the line or else the request names."""
    for request, output in read:
        # File names, and anything with a wildcard, which can stand for more files.
        asked = re.findall(r"[\w./-]+\.md\b|[\w./*?\[\]-]*[*?\[][\w./*?\[\]-]*", request)
        same = [a for a in asked if Path(a).name == Path(name).name]
        others = {f for a in set(asked) - set(same) for f in SKILL.rglob(Path(a).name or "*")}
        clear = same and not any(quote in bare(f.read_text()) for f in others if f.is_file())
        for line in output.splitlines():
            label = re.match(r"(\S+\.md)[:-]", line)
            if quote in bare(line) and (leads_to(label[1], name) if label else clear):
                return True
    return False


def bare(text):
    """Words and signs only: no link targets, emphasis, quote marks or line breaks."""
    text = re.sub(r"\]\([^)\s]*\)", "]", text)
    text = re.sub(r"\{#[^\s{}]+\}|[\[\]*`>\\\"'“”‘’|]", " ", text)
    return " ".join(text.lower().split())


def quotes_in(answer):
    found = re.findall(r"^[ \t>]*(\S.*)$", answer, re.MULTILINE)
    found += re.findall(r"[\"“`]([^\"“”`\n]{12,})[\"”`]", answer)
    return {bare(re.sub(r"^(?:[-*>]|\d+\.)\s+", "", q)) for q in found} - {""}


def file_of(name):
    return SKILL / name if name.startswith("references/") else SKILL / "google-docs" / name


def problems(question, target):
    answer, read = answer_in(target)
    if not answer:
        return ["no answer"]
    named = [f for f in question["files"] if f in answer or Path(f).name in answer]
    if not named:
        return ["names no accepted file"]
    quotes = [q for q in quotes_in(answer) if len(q.split()) >= 5]
    true = [(q, f) for q in quotes for f in named if q in bare(file_of(f).read_text())]
    if not true:
        return ["no quote from the file it names"]
    if not any(was_read(q, f, read) for q, f in true):
        return ["did not read the quoted words in that file"]
    return []


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawTextHelpFormatter
    )
    parser.add_argument("questions", type=Path)
    parser.add_argument("out", type=Path)
    parser.add_argument("--model", required=True)
    parser.add_argument("--agent", choices=("claude", "codex"), default="claude")
    parser.add_argument("--repeat", type=int, default=1)
    parser.add_argument("--only", default="", help="question ids, separated by commas")
    chosen = parser.parse_args()
    only = set(filter(None, chosen.only.split(",")))
    questions = [q for q in json.loads(chosen.questions.read_text()) if not only or q["id"] in only]
    chosen.out.mkdir(parents=True, exist_ok=True)
    runs = [
        (q, chosen.out / f"{q['id']}-{n}.jsonl")
        for q in questions
        for n in range(1, chosen.repeat + 1)
    ]
    with ThreadPoolExecutor(6) as pool:
        list(pool.map(lambda run: ask(*run, chosen.agent, chosen.model), runs))
    failed = 0
    for question, target in runs:
        found = problems(question, target)
        failed += bool(found)
        (target.with_suffix(".md")).write_text(answer_in(target)[0])
        print(f"{'FAIL' if found else 'ok':5}{target.stem}  {'; '.join(found)}")
    print(f"{len(runs) - failed} of {len(runs)} rest on an accepted file. Answers: {chosen.out}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
