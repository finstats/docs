"""The Patch notes pages, written at build time from FinStats' own CHANGELOG.md.

FinStats' CHANGELOG.md stays the one source of the notes (it is also the app's Patch notes tab), so nothing of it is
copied into this repository: this hook reads it from a FinStats checkout and adds the pages to the build, one page a
series (2.4, 2.3, ...) and an index of every release, under "Patch notes" in the FinStats section of the nav.

Where the notes come from, by environment variable:

  FINSTATS_DIR          a FinStats checkout with its tags; default: ../finstats beside this repository
  FINSTATS_NOTES_REF    the git ref whose CHANGELOG.md is read; default: FinStats' newest release tag (vX.Y.Z)
  FINSTATS_NOTES_UPTO   leave out every release newer than this one; default: extra.finstats_version in
                        mkdocs.yml, which a version branch (2.3.0, ...) sets to its own release

A release without a vX.Y.Z tag is said to be not released yet (the dev pages read the dev branch's notes).
"""

import logging
import os
import re
import subprocess

from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File

log = logging.getLogger("mkdocs.hooks.patch_notes")

FOLDER = "finstats/patch-notes"
HEADING = re.compile(r"^## \[(\d+)\.(\d+)\.(\d+)\] - (\d{4}-\d{2}-\d{2})(?: to (\d{4}-\d{2}-\d{2}))?\s*$")
KIND = re.compile(r"^### (.+?)\s*$")

_pages = {}


def _git(repo, *args):
    run = subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True)
    if run.returncode != 0:
        raise PluginError(f"patch notes: git {' '.join(args)} failed in {repo}: {run.stderr.strip()}")
    return run.stdout


def _version(text):
    return tuple(int(part) for part in text.split("."))


def _releases(repo):
    """Every vX.Y.Z tag of FinStats, as version tuples."""
    tags = _git(repo, "tag", "--list", "v*").split()
    return {_version(t[1:]) for t in tags if re.fullmatch(r"v\d+\.\d+\.\d+", t)}


def parse(text):
    """The releases in a CHANGELOG.md, newest first: version, first day, release day, title, [(kind, [lines])]."""
    releases, current, kind = [], None, None
    for line in text.splitlines():
        found = HEADING.match(line)
        if found:
            a, b, c, first, last = found.groups()
            current = {"version": (int(a), int(b), int(c)), "started": first if last else None,
                       "date": last or first, "title": [], "kinds": []}
            releases.append(current)
            kind = None
            continue
        if current is None:
            continue
        if line.startswith("## "):
            current, kind = None, None
            continue
        named = KIND.match(line)
        if named:
            kind = (named.group(1), [])
            current["kinds"].append(kind)
        elif kind is not None:
            kind[1].append(line)
        elif line.strip():
            current["title"].append(line.strip())
    for release in releases:
        release["title"] = " ".join(release["title"])
        for _, lines in release["kinds"]:
            while lines and not lines[-1].strip():
                lines.pop()
    return releases


def _name(version):
    return ".".join(str(part) for part in version)


def _series(version):
    return f"{version[0]}.{version[1]}"


def _when(release):
    if release["started"]:
        return f"Made from {release['started']} and released on {release['date']}."
    return f"Released on {release['date']}."


def pages(releases, released):
    """{file name: markdown}: an index and one page a series, newest first."""
    series = {}
    for release in releases:
        series.setdefault(_series(release["version"]), []).append(release)

    out = {}
    index = [
        "# Patch notes",
        "",
        "What changed in each release of FinStats, newest first: the notes the **Patch notes** tab in FinStats shows,",
        "taken from its [`CHANGELOG.md`](https://github.com/finstats/finstats/blob/main/CHANGELOG.md). Each series",
        "has a page; a release's heading links to it.",
        "",
        "| Series | | Releases |",
        "|---|---|---|",
    ]
    for name, members in series.items():
        opening = next((r for r in members if r["version"][2] == 0), None)
        headline = opening["title"] if opening and opening["title"] else ""
        links = ", ".join(f"[{_name(r['version'])}]({name}.md#v{_name(r['version'])})" for r in members)
        index.append(f"| [{name}]({name}.md) | {headline} | {links} |")

        body = [f"# FinStats {name}", ""]
        if headline:
            body += [headline, ""]
        for release in members:
            version = _name(release["version"])
            body += [f"## {version} {{#v{version}}}", ""]
            if release["version"] not in released:
                body += ["**Not released yet.** These notes may still change before it is.", ""]
            body += [f"*{_when(release)}*", ""]
            if release["title"] and release["version"][2] != 0:
                body += [release["title"], ""]
            for kind, lines in release["kinds"]:
                body += [f'<h3 class="fs-notes-kind">{kind}</h3>', ""] + lines + [""]
        out[f"{name}.md"] = "\n".join(body)
    out["index.md"] = "\n".join(index) + "\n"
    return out


def _source(own):
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    repo = os.environ.get("FINSTATS_DIR") or os.path.join(os.path.dirname(here), "finstats")
    if not os.path.isdir(repo):
        raise PluginError(
            f"patch notes: no FinStats checkout at {repo}. Clone github.com/finstats/finstats beside this repository, "
            "or name one with FINSTATS_DIR.")
    released = _releases(repo)
    if not released:
        raise PluginError(f"patch notes: {repo} has no vX.Y.Z tags; fetch them (git fetch --tags).")
    ref = os.environ.get("FINSTATS_NOTES_REF") or "v" + _name(max(released))
    text = _git(repo, "show", f"{ref}:CHANGELOG.md")
    if chr(0x2014) in text:
        raise PluginError(f"patch notes: {ref}:CHANGELOG.md holds an em-dash, which no fin* page may carry.")
    releases = parse(text)
    upto = os.environ.get("FINSTATS_NOTES_UPTO") or own
    if upto:
        releases = [r for r in releases if r["version"] <= _version(upto)]
    if not releases:
        raise PluginError(f"patch notes: no release found in {ref}:CHANGELOG.md")
    log.info("patch notes: %d releases from %s:CHANGELOG.md", len(releases), ref)
    return releases, released


def _find(nav, target):
    """The list in the nav that holds target (a file name), else None."""
    for entry in nav:
        values = entry.values() if isinstance(entry, dict) else [entry]
        for value in values:
            if value == target:
                return nav
            if isinstance(value, list):
                found = _find(value, target)
                if found is not None:
                    return found
    return None


def on_config(config):
    releases, released = _source(str(config.extra.get("finstats_version") or ""))
    _pages.clear()
    _pages.update(pages(releases, released))
    section = [f"{FOLDER}/index.md"] + [
        {name[:-3]: f"{FOLDER}/{name}"} for name in _pages if name != "index.md"]
    nav = config.nav
    if nav is None:
        return config
    if _find(nav, f"{FOLDER}/index.md") is not None:
        holder = _find(nav, f"{FOLDER}/index.md")
        for i, entry in enumerate(holder):
            if entry == f"{FOLDER}/index.md" or (isinstance(entry, dict) and f"{FOLDER}/index.md" in entry.values()):
                holder[i] = {"Patch notes": section}
        return config
    # After "Updating and moving" where there is one, else at the end of FinStats' own section.
    holder = _find(nav, "finstats/updating.md")
    if holder is not None:
        at = next(i for i, e in enumerate(holder) if isinstance(e, dict) and "finstats/updating.md" in e.values()) + 1
        holder.insert(at, {"Patch notes": section})
    else:
        holder = _find(nav, "finstats/index.md") or _find(nav, "index.md") or nav
        holder.append({"Patch notes": section})
    return config


def on_files(files, config):
    for name, text in _pages.items():
        files.append(File.generated(config, f"{FOLDER}/{name}", content=text))
    return files


def on_page_context(context, page, config, nav):
    # A generated page has no source here to edit.
    if page.file.src_uri.startswith(FOLDER + "/"):
        page.edit_url = None
    return context
