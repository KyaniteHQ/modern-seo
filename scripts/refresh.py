"""Brings skills/modern-seo/google-docs up to date with Google's Search documentation.

refresh.py                    download, convert, check, then replace the copy
refresh.py --check            check the copy without internet access
"""

import argparse
import datetime
import json
import re
import shutil
import subprocess
import sys
import tempfile
from collections import defaultdict
from pathlib import Path

from capture import CHANGE_LOG, ORIGIN, CaptureError, capture, file_of, path_of, request
from convert import ConversionError, Links, Page, Renderer, finish, headings_with_lines, plain

REPOSITORY = Path(__file__).resolve().parent.parent
MOST_DELETIONS = 0.05
MOST_FILES = 200  # Users report that claude.ai refuses a skill with more.
INDEX_DATE = re.compile(r"Last change: \S+")


class RefreshError(Exception):
    pass


def paths_in(docs):
    return {
        "/" + str(f.relative_to(docs)).removesuffix(".md")
        for f in docs.rglob("*.md")
        if f.name != "INDEX.md"
    }


def sort_pages(record, known):
    """Splits what Google answered into pages to keep, pages that are gone, and old addresses."""
    listed, keep, gone, moved = set(record["listed"]), set(), {}, {}
    answers = record["old"] | record["answers"]
    landing = {p: path_of(a["final"]) for p, a in answers.items() if a["status"] == 200}
    for path in record["answers"]:
        if landing.get(path) == path:
            keep.add(path)
    for path, answer in answers.items():
        if path in keep:
            continue
        target = landing.get(path)
        if target in keep:
            moved[path] = (target, answer["final"].partition("#")[2])
        elif path in listed:
            raise RefreshError(
                f"{path} is listed, but answers {answer['status']} {answer['final']}"
            )
        if path not in known:
            continue
        if target == CHANGE_LOG:
            gone[path] = f"retired, see {answer['final']}"
        elif target in keep:
            gone[path] = f"moved to {answer['final']}"
        elif answer["status"] in (404, 410):
            gone[path] = f"deleted by Google (HTTP {answer['status']})"
        else:
            raise RefreshError(f"{path} now leads to {answer['final']}, which is not in the docs")
    return keep, gone, moved


def convert(keep, moved, folder, docs):
    """Writes every page and the index. Returns the section links that Google itself broke."""
    pages = {p: Page(p, (folder / "html" / file_of(p)).read_text()) for p in sorted(keep)}
    links, wanted, broken = Links(pages, moved), defaultdict(set), []
    for path, page in pages.items():
        for address in page.links():
            target, full, section = links.split(path, address)
            if target and section:
                wanted[target].add(section)
            elif target and "#" in full:
                broken.append(f"{path}: {address}")
    for path, page in pages.items():
        target = docs / file_of(path)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(finish(page, Renderer(page, links, wanted[path]).render()))
    (docs / "INDEX.md").write_text(index_of(pages))
    return broken


def index_of(pages):
    lines = [
        "# Index of the local copy of Google's Search documentation",
        "",
        f"{len(pages)} pages. Last change: {datetime.date.today()}. Each line: title, file, "
        "Google's date for the page, Google's description.",
    ]
    folder = None
    for path, page in sorted(pages.items(), key=lambda item: (item[0].rpartition("/")[0], item[0])):
        if path.rpartition("/")[0] != folder:
            folder = path.rpartition("/")[0]
            lines += ["", f"## {folder[1:]}/", ""]
        lines.append(
            f"- [{page.title}]({file_of(path)}) {page.updated}. {page.description}".rstrip()
        )
    return "\n".join(lines) + "\n"


def same(old, new):
    names = lambda folder: {str(f.relative_to(folder)) for f in folder.rglob("*") if f.is_file()}
    if not old.exists() or names(old) != names(new):
        return False
    read = lambda file: INDEX_DATE.sub("", file.read_text())
    return all(read(old / name) == read(new / name) for name in names(new))


def headings(file):
    if not file.exists():
        return []
    return [
        plain(line.lstrip("# ")) for _, line in headings_with_lines(file.read_text().split("\n"))
    ]


def quoted(text):
    """As code, so that GitHub does not read an @word as a person."""
    return "`" + text.replace("`", "") + "`"


def own_files_linking_to(names, skill):
    found = defaultdict(list)
    for file in sorted([*skill.glob("*.md"), *skill.glob("references/*.md")]):
        text = file.read_text()
        for name in names:
            if name in text or f"{ORIGIN}/{name.removesuffix('.md')}" in text:
                found[str(file.relative_to(skill))].append(name)
    return found


def count_files(skill, docs, new):
    """How many files the skill has once `new` takes the place of `docs`."""
    own = [
        f
        for f in skill.rglob("*")
        if f.is_file()
        and docs not in f.parents
        and not any(part.startswith(".") for part in f.relative_to(skill).parts)
    ]
    return len(own) + sum(f.is_file() for f in new.rglob("*"))


def summary(old, new, gone, broken, skill):
    before, after = {file_of(p) for p in paths_in(old)}, {file_of(p) for p in paths_in(new)}
    changed = [n for n in sorted(before & after) if (old / n).read_text() != (new / n).read_text()]
    out = ["Google changed its Search documentation. This updates the local copy.", ""]

    def section(title, lines):
        if lines:
            out.extend([f"## {title} ({len(lines)})", "", *(f"- {line}" for line in lines), ""])

    log = file_of(CHANGE_LOG)
    if before:
        news = [h for h in headings(new / log) if h not in set(headings(old / log))]
        section("New in Google's change log", [quoted(h) for h in news])
    section("Pages added", [quoted(n) for n in sorted(after - before)] if before else [])
    section("Pages removed", [f"{quoted(file_of(p))}: {why}" for p, why in sorted(gone.items())])
    section("Pages changed", [quoted(n) for n in changed])
    lost = [
        f"{quoted(n)}: {quoted(h)}"
        for n in changed
        for h in headings(old / n)
        if h not in set(headings(new / n))
    ]
    section("Headings that disappeared", lost)
    touched = own_files_linking_to(changed + [file_of(p) for p in gone], skill)
    section(
        "Our own files that name a changed or removed page",
        [f"{quoted(f)}: {', '.join(map(quoted, names))}" for f, names in touched.items()],
    )
    if broken:
        out += [
            f"{len(broken)} section links are broken on Google's own site. Here they open the page.",
            "",
        ]
    text = "\n".join(out)
    return text if len(text) < 60000 else text[:60000] + "\n\nThe rest is cut. See the diff.\n"


def raise_version(manifest):
    text = manifest.read_text()
    version = json.loads(text)["version"]
    major, minor, patch = version.split(".")
    raised = f"{major}.{minor}.{int(patch) + 1}"
    manifest.write_text(text.replace(f'"version": "{version}"', f'"version": "{raised}"', 1))


def check(docs, *folder):
    script = Path(__file__).with_name("check_copy.py")
    return subprocess.run([sys.executable, "-I", script, docs, *folder]).returncode == 0


def refresh(docs, manifest, folder, accept_large_change=False, get=request, reuse=False):
    """Returns the summary, or None when Google changed nothing."""
    known = paths_in(docs) if docs.exists() else set()
    if reuse:
        record = json.loads((folder / "capture.json").read_text())
        newer = sorted(known - set(record["answers"]))
        if newer:
            raise RefreshError(f"the saved answers are older than the copy, which has {newer[0]}")
    else:
        record = capture(folder, known, get)
    keep, gone, moved = sort_pages(record, known)
    if len(gone) > MOST_DELETIONS * len(known) and not accept_large_change:
        raise RefreshError(
            f"{len(gone)} of {len(known)} pages would be deleted. Look at them, "
            "then use --accept-large-change if this is right."
        )
    docs.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=docs.parent, prefix=".new-docs-") as place:
        new = Path(place) / docs.name
        new.mkdir()
        broken = convert(keep, moved, folder, new)
        if not check(new, folder):
            raise RefreshError("the new copy does not match Google's pages")
        if same(docs, new):
            return None
        files = count_files(docs.parent, docs, new)
        if files > MOST_FILES:
            added = ", ".join(file_of(p) for p in sorted(paths_in(new) - known))
            raise RefreshError(
                f"the skill would have {files} files, and {MOST_FILES} is the most. "
                f"Pages added: {added or 'none'}. Join or leave out files first."
            )
        text = summary(docs, new, gone, broken, docs.parent)
        text += f"\nThe skill now has {files} of at most {MOST_FILES} files.\n"
        old = Path(place) / "old"
        if docs.exists():
            docs.rename(old)
        new.rename(docs)
    if known:
        raise_version(manifest)
    return text


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawTextHelpFormatter
    )
    parser.add_argument("--check", action="store_true", help="only check the copy, offline")
    parser.add_argument("--accept-large-change", action="store_true", help="allow many deletions")
    parser.add_argument("--capture", type=Path, metavar="FOLDER", help="keep Google's answers here")
    parser.add_argument("--reuse", action="store_true", help="use the answers already in --capture")
    parser.add_argument("--summary", type=Path, metavar="FILE", help="write the summary here")
    chosen = parser.parse_args()
    docs = REPOSITORY / "skills/modern-seo/google-docs"
    if chosen.check:
        return 0 if check(docs) else 1
    folder = chosen.capture or Path(tempfile.mkdtemp(prefix="google-docs-"))
    try:
        if not chosen.reuse and folder.exists() and any(folder.iterdir()):
            raise RefreshError(f"{folder} is not empty")
        text = refresh(
            docs,
            REPOSITORY / ".claude-plugin/plugin.json",
            folder,
            chosen.accept_large_change,
            reuse=chosen.reuse,
        )
    except (CaptureError, ConversionError, RefreshError) as error:
        print(f"Stopped, the copy is unchanged: {error}", file=sys.stderr)
        return 1
    finally:
        if not chosen.capture:
            shutil.rmtree(folder)
    if text and chosen.summary:
        chosen.summary.write_text(text)
        print(f"Updated the copy. Summary: {chosen.summary}")
    else:
        print(text or "Google changed nothing.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
