"""Checks that ordinary requests start the skill, and that similar ones don't.

start.py visible|held|checks OUT --model MODEL [--repeat 3] [--others FOLDER]

Runs Claude Code in a folder with one page and the skills of this repository. It leaves out your
own settings and skills, because an installed copy of modern-seo would replace the one under test.
--others adds the skills in a folder, such as ~/.claude/skills, so that the skill has to compete;
it skips skills that have a name from this repository. A request that should start the skill must
do so in at least two thirds of its runs, any other in at most one. Keep the "held" half of
start-requests.json for a description you no longer change. "checks" is about seo-live-checks.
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

HERE = Path(__file__).resolve().parent
SKILLS = HERE.parents[1] / "skills"
PAGE = "<!doctype html><title>Pancakes</title><h1>Pancakes</h1><p>Flour, milk, eggs.</p>"


def install(place, others):
    ours = [folder for folder in SKILLS.iterdir() if (folder / "SKILL.md").exists()]
    names = {folder.name for folder in ours}
    more = sorted(others.expanduser().iterdir()) if others else []
    more = [folder for folder in more if (folder / "SKILL.md").exists()]
    for folder in ours + [folder for folder in more if folder.name not in names]:
        shutil.copytree(folder, place / ".claude/skills" / folder.name)


def ask(request, target, model, others):
    if target.exists() and '"type":"result"' in target.read_text():
        return
    with tempfile.TemporaryDirectory(prefix="start-") as place:
        install(Path(place), others)
        page = Path(place) / "src/pages/recipes/pancakes.html"
        page.parent.mkdir(parents=True)
        page.write_text(PAGE)
        words = ["claude", "-p", "--model", model, "--max-turns", "6", "--strict-mcp-config"]
        words += ["--setting-sources", "project"]
        words += ["--output-format", "stream-json", "--verbose", "--no-session-persistence"]
        run = subprocess.run(
            words, input=request, capture_output=True, text=True, cwd=place, check=False
        )
    target.write_text(run.stdout)


def started(target, skill):
    start = re.compile(rf"skill\W{{1,6}}(?:modern-seo:)?{re.escape(skill)}\W")
    for line in target.read_text().splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if event.get("type") != "assistant":
            continue
        for part in event["message"]["content"]:
            if part["type"] == "tool_use" and start.search(json.dumps(part["input"])):
                return True
    return False


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawTextHelpFormatter
    )
    parser.add_argument("half", choices=("visible", "held", "checks"))
    parser.add_argument("out", type=Path)
    parser.add_argument("--model", required=True)
    parser.add_argument("--repeat", type=int, default=3)
    parser.add_argument("--others", type=Path, help="a folder with other skills to install")
    chosen = parser.parse_args()
    skill = "seo-live-checks" if chosen.half == "checks" else "modern-seo"
    chosen.out.mkdir(parents=True, exist_ok=True)
    requests = json.loads((HERE / "start-requests.json").read_text())[chosen.half]
    runs = {
        (kind, number, request): [
            chosen.out / f"{chosen.half}-{kind}-{number}-{n}.jsonl"
            for n in range(1, chosen.repeat + 1)
        ]
        for kind, texts in requests.items()
        for number, request in enumerate(texts, 1)
    }
    with ThreadPoolExecutor(6) as pool:
        jobs = [(request, t) for (_, _, request), targets in runs.items() for t in targets]
        list(pool.map(lambda job: ask(*job, chosen.model, chosen.others), jobs))
    failed = 0
    for (kind, _, request), targets in runs.items():
        count = sum(started(t, skill) for t in targets)
        good = count * 3 >= chosen.repeat * 2 if kind == "start" else count <= 1
        failed += not good
        print(f"{'ok' if good else 'FAIL':5}{kind:6}started {count} of {len(targets)}  {request}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
