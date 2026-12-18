#!/usr/bin/env python3
"""Builds the whole site: the released pages at the root, dev's under /dev/, every older version under /X.Y.Z/.

    python3 tools/build-site.py --out _site [--base-url https://finstats.no/] [--root main] [--dev dev]

Every FinStats release has a branch of its own here, named after it without the v (1.0.0, ..., 2.4.1): the
documentation as it was for that release, an ordinary docs tree that builds by itself. This script lists those branches
(only names that are exactly X.Y.Z), builds each into /X.Y.Z/ with a banner that names the newest release, keeps them
out of search engines, and writes versions.json, the list the header's version selector reads: the root first, titled
with FinStats' newest release, then Dev, then every version branch, newest first. The branch of the newest release is
not built twice: the root is that release's documentation.

Every build takes its Patch notes pages from FinStats' CHANGELOG.md (hooks/patch_notes.py), so --finstats must be a
FinStats checkout with its tags. A version's notes stop at that version; dev's are read from FinStats' dev branch.

Run it with the Python that has the pinned requirements (pip install -r requirements.txt), or name an mkdocs with
--mkdocs. Nothing is written outside --out and a temporary folder.
"""

import argparse
import concurrent.futures
import hashlib
import json
import os
import posixpath
import re
import shutil
import subprocess
import sys
import tempfile
import time
from urllib.parse import unquote

VERSION = re.compile(r"^(\d+)\.(\d+)\.(\d+)$")
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOTE = ('<p role="note" style="margin:0;padding:8px 16px;background:{bg};color:#fff;'
        'font:500 14px/1.5 system-ui,sans-serif;text-align:center">{text}</p>')
LINK = '<a style="color:inherit;text-decoration:underline" href="{href}">{label}</a>'
PICTURES = (".png", ".jpg", ".jpeg", ".webp", ".gif")


def run(cmd, **kw):
    done = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if done.returncode != 0:
        raise SystemExit(f"failed: {' '.join(cmd)}\n{done.stdout}{done.stderr}")
    return done.stdout


def git(repo, *args):
    return run(["git", "-C", repo, *args])


def key(version):
    return tuple(int(p) for p in version.split("."))


def releases(finstats):
    tags = git(finstats, "tag", "--list", "v*").split()
    return sorted({t[1:] for t in tags if VERSION.match(t[1:])}, key=key)


def branches(repo, prefix):
    refs = git(repo, "for-each-ref", "--format=%(refname)", prefix).split()
    found = {}
    for ref in refs:
        name = ref[len(prefix):]
        if VERSION.match(name):
            found[name] = ref
    return found


def resolve(repo, ref):
    for candidate in (ref, f"origin/{ref}"):
        if subprocess.run(["git", "-C", repo, "rev-parse", "--verify", "-q", candidate + "^{commit}"],
                          capture_output=True).returncode == 0:
            return candidate
    return None


def unpack(repo, source, into):
    """A directory as it stands, or a git ref of repo, into a fresh folder."""
    if os.path.isdir(source):
        shutil.copytree(source, into, ignore=shutil.ignore_patterns(".git", "site", "_site", "node_modules"))
        return
    os.makedirs(into)
    archive = subprocess.Popen(["git", "-C", repo, "archive", source], stdout=subprocess.PIPE)
    run(["tar", "-x", "-C", into], stdin=archive.stdout)
    if archive.wait() != 0:
        raise RuntimeError(f"failed: git archive {source} in {repo}")


def configure(tree, site_url, hook):
    """The site's address, and today's Patch notes hook, whatever the branch carries."""
    path = os.path.join(tree, "mkdocs.yml")
    with open(path, encoding="utf-8") as f:
        text = f.read()
    text = re.sub(r"(?m)^site_url: .*$", f"site_url: {site_url}", text)
    if not re.search(r"(?m)^hooks:", text):
        text = text.rstrip("\n") + "\n\nhooks:\n  - hooks/patch_notes.py\n"
    if not re.search(r"(?m)^  version:\s*$", text):
        raise RuntimeError(f"{tree}: mkdocs.yml has no extra.version, so its pages would have no version selector")
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    os.makedirs(os.path.join(tree, "hooks"), exist_ok=True)
    shutil.copyfile(hook, os.path.join(tree, "hooks", "patch_notes.py"))


def mark(folder, note=None, noindex=True, rewrite_dev_links=False):
    for top, _, names in os.walk(folder):
        for name in names:
            path = os.path.join(top, name)
            if rewrite_dev_links and name.endswith((".html", ".js", ".sh")):
                with open(path, encoding="utf-8") as f:
                    text = f.read()
                changed = re.sub(r"https://(finui|finmotion)\.finstats\.no", r"https://\1.finstats.no/dev", text)
                if changed != text:
                    with open(path, "w", encoding="utf-8") as f:
                        f.write(changed)
            if not name.endswith(".html"):
                continue
            with open(path, encoding="utf-8") as f:
                text = f.read()
            if noindex:
                text = text.replace("<head>", '<head><meta name="robots" content="noindex">', 1)
            if note:
                text = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + note, text, count=1)
            with open(path, "w", encoding="utf-8") as f:
                f.write(text)


IMAGE = "ghcr.io/finstats/finstats"
# The pages whose commands run the version they document: there `:latest` would install another one. Updating and
# reporting keep `:latest`, which there means the newest.
PINNED = ("finstats/install", "finstats/imports")


def pin_image(folder, tag):
    """Each version's install and import commands name its own image tag instead of :latest."""
    for sub in PINNED:
        for top, _, names in os.walk(os.path.join(folder, sub)):
            for name in names:
                if not name.endswith(".html"):
                    continue
                path = os.path.join(top, name)
                with open(path, encoding="utf-8") as f:
                    text = f.read()
                pinned = text.replace(IMAGE + ":latest", f"{IMAGE}:{tag}")
                if pinned != text:
                    with open(path, "w", encoding="utf-8") as f:
                        f.write(pinned)


def dedupe(out, folders):
    """A picture that is byte for byte in the root or a newer version is linked there instead of kept again."""
    canonical, moved = {}, {}
    for folder in folders:
        for top, dirs, names in os.walk(folder):
            if folder == out:
                dirs[:] = [d for d in dirs if os.path.join(top, d) not in folders and d != "dev"]
            for name in names:
                if not name.lower().endswith(PICTURES):
                    continue
                path = os.path.join(top, name)
                if os.path.getsize(path) < 8192:
                    continue
                with open(path, "rb") as f:
                    digest = hashlib.sha256(f.read()).hexdigest()
                if digest in canonical:
                    moved[path] = canonical[digest]
                else:
                    canonical[digest] = path
    attribute = re.compile(r'(\s(?:src|href)=")([^"#?]+)([^"]*")')
    for folder in folders[1:]:
        for top, _, names in os.walk(folder):
            for name in names:
                if not name.endswith(".html"):
                    continue
                path = os.path.join(top, name)
                with open(path, encoding="utf-8") as f:
                    text = f.read()

                def swap(m):
                    url = m.group(2)
                    if re.match(r"^[a-z]+:|^/", url):
                        return m.group(0)
                    target = posixpath.normpath(posixpath.join(top, unquote(url)))
                    if target not in moved:
                        return m.group(0)
                    return m.group(1) + posixpath.relpath(moved[target], top) + m.group(3)

                changed = attribute.sub(swap, text)
                if changed != text:
                    with open(path, "w", encoding="utf-8") as f:
                        f.write(changed)
    saved = 0
    for path in moved:
        saved += os.path.getsize(path)
        os.remove(path)
    return len(moved), saved


def named(out, hashes):
    """The text files of the site that name an account whose SHA-256 is one of hashes as a home of finstats
    (`<account>/finstats`, also URL-encoded). The account's name alone is no leak: an address of its own may hold it."""
    found = []
    for top, _, names in os.walk(out):
        for name in names:
            if not name.endswith((".html", ".xml", ".json", ".js", ".txt")):
                continue
            path = os.path.join(top, name)
            with open(path, encoding="utf-8", errors="ignore") as f:
                words = set(re.findall(r"([a-z0-9-]+)(?:/|%2f)finstats", f.read().lower()))
            if any(hashlib.sha256(w.encode()).hexdigest() in hashes for w in words):
                found.append(path)
    return found


def size(folder):
    total = count = 0
    for top, _, names in os.walk(folder):
        for name in names:
            total += os.path.getsize(os.path.join(top, name))
            count += 1
    return total, count


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--out", required=True, help="where the site goes (replaced)")
    parser.add_argument("--base-url", default="https://finstats.no/", help="the site's address (default: %(default)s)")
    parser.add_argument("--repo", default=HERE, help="the docs repository with the version branches (default: this one)")
    parser.add_argument("--root", default="main", help="the released pages: a directory or a ref of --repo (default: main)")
    parser.add_argument("--dev", default="dev", help="dev's pages: a directory, a ref of --repo, or none (default: dev)")
    parser.add_argument("--branches", default="refs/heads/",
                        help="where the version branches are listed (default: %(default)s; CI: refs/remotes/origin/)")
    parser.add_argument("--only", default="", help="build only these versions, comma-separated (to check one)")
    parser.add_argument("--finstats", default=os.path.join(os.path.dirname(HERE), "finstats"),
                        help="a FinStats checkout with its tags (default: ../finstats)")
    parser.add_argument("--dev-notes-ref", default="dev", help="FinStats' ref for dev's patch notes (default: dev)")
    parser.add_argument("--dev-note", default="The documentation as it will be: this is the dev branch, not released yet.",
                        help="the banner over dev's pages")
    parser.add_argument("--dev-optional", action="store_true",
                        help="a dev that does not build is left out rather than failing the site (CI, except on dev's push)")
    parser.add_argument("--noindex", action="store_true", help="every page asks search engines to stay away (a preview)")
    parser.add_argument("--mkdocs", default=f"{sys.executable} -m mkdocs", help="how mkdocs is run")
    parser.add_argument("--jobs", type=int, default=os.cpu_count() or 2)
    args = parser.parse_args()

    started = time.monotonic()
    base = args.base_url.rstrip("/") + "/"
    repo = os.path.abspath(args.repo)
    finstats = os.path.abspath(args.finstats)
    out = os.path.abspath(args.out)
    if not os.path.isdir(finstats):
        raise SystemExit(f"no FinStats checkout at {finstats} (--finstats)")

    tags = releases(finstats)
    if not tags:
        raise SystemExit(f"{finstats} has no vX.Y.Z tags; fetch them")
    newest = tags[-1]
    found = branches(repo, args.branches)
    strays = sorted(set(found) - set(tags), key=key)
    if strays:
        raise SystemExit(f"version branches for releases FinStats never made: {', '.join(strays)}")
    missing = [t for t in tags if key(t) >= (1, 0, 0) and t not in found]
    if missing:
        print(f"warning: no documentation branch yet for {', '.join(missing)}", file=sys.stderr)
    older = sorted((v for v in found if v != newest), key=key, reverse=True)
    if args.only:
        wanted = [v.strip() for v in args.only.split(",") if v.strip()]
        unknown = [v for v in wanted if v not in older]
        if unknown:
            raise SystemExit(f"--only names no older version branch: {', '.join(unknown)}")
        older = [v for v in older if v in wanted]

    dev_source = None if args.dev == "none" else args.dev
    dev_notes = resolve(finstats, args.dev_notes_ref) if dev_source else None
    if dev_source and not dev_notes:
        print(f"warning: FinStats has no {args.dev_notes_ref}; dev's patch notes are the released ones", file=sys.stderr)

    work = tempfile.mkdtemp(prefix="finstats-site-")
    hook_tree = os.path.join(work, "_hook")
    unpack(repo, args.root, hook_tree)
    hook = os.path.join(hook_tree, "hooks", "patch_notes.py")
    if not os.path.isfile(hook):
        raise SystemExit(f"{args.root} has no hooks/patch_notes.py")

    # (name, source, address, where it goes in the site, FinStats ref for its notes, last version in its notes)
    jobs = [("root", args.root, base, "", None, None)]
    if dev_source:
        jobs.append(("dev", dev_source, base + "dev/", "dev", dev_notes, None))
    jobs += [(v, found[v], f"{base}{v}/", v, None, v) for v in older]

    mkdocs = args.mkdocs.split()
    env_base = dict(os.environ, FINSTATS_DIR=finstats, NO_MKDOCS_2_WARNING="1")
    timings = {}

    def build(job):
        name, source, site_url, _, notes_ref, upto = job
        began = time.monotonic()
        tree = os.path.join(work, name)
        unpack(repo, source, tree)
        configure(tree, site_url, hook)
        env = dict(env_base)
        env.pop("FINSTATS_NOTES_REF", None)
        env.pop("FINSTATS_NOTES_UPTO", None)
        if notes_ref:
            env["FINSTATS_NOTES_REF"] = notes_ref
        if upto:
            env["FINSTATS_NOTES_UPTO"] = upto
        done = subprocess.run(mkdocs + ["build", "--strict", "-q", "-d", os.path.join(work, "_out", name)],
                              cwd=tree, env=env, capture_output=True, text=True)
        if done.returncode != 0:
            raise RuntimeError(f"{name}: mkdocs build --strict failed\n{done.stdout}{done.stderr}")
        timings[name] = time.monotonic() - began
        return name

    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.jobs)) as pool:
        futures = {pool.submit(build, j): j[0] for j in jobs}
        for future in concurrent.futures.as_completed(futures):
            try:
                future.result()
            except (Exception, SystemExit) as failed:
                if futures[future] == "dev" and args.dev_optional:
                    print(f"warning: dev left out, it does not build:\n{failed}", file=sys.stderr)
                    dev_source = None
                else:
                    raise SystemExit(str(failed))

    if os.path.exists(out):
        shutil.rmtree(out)
    shutil.move(os.path.join(work, "_out", "root"), out)
    mark(out, noindex=args.noindex)
    pin_image(out, newest)
    if dev_source:
        note = NOTE.format(bg="#5b3fd6", text=args.dev_note + " " + LINK.format(href=base, label="The released one"))
        shutil.move(os.path.join(work, "_out", "dev"), os.path.join(out, "dev"))
        mark(os.path.join(out, "dev"), note=note, rewrite_dev_links=True)
        pin_image(os.path.join(out, "dev"), "dev")
    for v in older:
        text = f"The documentation of FinStats {v}. The newest is {LINK.format(href=base, label=newest)}."
        shutil.move(os.path.join(work, "_out", v), os.path.join(out, v))
        mark(os.path.join(out, v), note=NOTE.format(bg="#6b4a12", text=text))
        pin_image(os.path.join(out, v), v)

    listed = [{"version": ".", "title": newest, "aliases": ["latest"]}]
    if dev_source:
        listed.append({"version": "dev", "title": "Dev", "aliases": []})
    listed += [{"version": v, "title": v, "aliases": []} for v in older]
    with open(os.path.join(out, "versions.json"), "w", encoding="utf-8") as f:
        json.dump(listed, f)

    folders = [out] + [os.path.join(out, v) for v in older]
    shared, saved = dedupe(out, folders)

    # The project's home before 2.0.0 was a personal account; no page may name it. Only its hash is written here.
    leaks = named(out, {"e8f8477165939f3233606e99b62b1c103a2c44aa0067fb498fbf209376ffcd4f"})
    if leaks:
        raise SystemExit("pages name the project's old home:\n  " + "\n  ".join(leaks))
    # Nor may a page hold an em-dash (the owner's rule for every fin* repository); Material's own scripts may.
    dashes = subprocess.run(["grep", "-rl", "--include=*.html", "--include=*.xml", "--include=*.json", chr(0x2014), out],
                            capture_output=True, text=True).stdout.split()
    if dashes:
        raise SystemExit("pages hold an em-dash:\n  " + "\n  ".join(dashes))

    shutil.rmtree(work, ignore_errors=True)
    total, count = size(out)
    print(f"built {len(timings)} sites in {time.monotonic() - started:.1f} s with {args.jobs} jobs: "
          f"root {newest}" + (", dev" if dev_source else "") + (f", {len(older)} older" if older else ""))
    for name in sorted(timings, key=lambda n: (n not in ("root", "dev"), key(n) if VERSION.match(n) else ())):
        print(f"  {name:<6} {timings[name]:5.1f} s")
    print(f"{count} files, {total / 1e6:.1f} MB; {shared} pictures linked to an identical copy instead ({saved / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
