# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The documentation of FinStats, FinUI and FinMotion (`github.com/finstats/docs`), built with MkDocs and Material for
MkDocs and published by `.github/workflows/pages.yml` at <https://finstats.no/>. **All documentation of the
fin\* projects is written here**, never in the code's repositories (the owner's decision, 2026-10-07). Those keep only
what GitHub or the build needs from them: each README (a short landing page that links here), FinStats'
`CONTRIBUTING.md` and `SECURITY.md` (short pointers to the pages here, because GitHub reads them from the repository),
`CODE_OF_CONDUCT.md`, the `.github/` forms, and `CHANGELOG.md`, which FinStats compiles in as its Patch notes and so stays
there. Agent guidance (each `CLAUDE.md`) is not documentation and stays with its code.

Four repositories, side by side under `~/projects`: `finstats`, `finui`, `finmotion` and this one, `docs`.

## Commands

```sh
mkdocs serve                    # http://127.0.0.1:8000, reloads on save
mkdocs build --strict           # what CI runs; a broken link, a missing anchor or a page outside the nav fails it
python3 tools/build-site.py --out _site   # the whole site: main at the root, dev at /dev/, every version branch
node tools/components.mjs       # type-checks snippets/, then writes the pages made from FinUI's and FinMotion's source
node tools/components.mjs --check   # writes nothing; fails when such a page is out of date
pip install -r requirements.txt # the pinned versions CI uses (MkDocs 2.0 drops the plugins Material needs)
```

## Layout

```
mkdocs.yml          the site, its theme and the nav; every page is listed in nav
docs/index.md       the front page
docs/finstats/      finstats: install, features, privacy, imports/ (index and one page per tracker), settings, updating, faq, tour,
                    security, reporting-security, api, contributing
docs/finui/         FinUI: index, using (install), create, icons, blocks, phone; components/ (written: one page a component)
docs/finmotion/     FinMotion: index, install, springs, layout; react/, parts, classes, functions (written)
snippets/finui/     more examples for a component's page: <component>/<n>-<what>.tsx, opening with `// # Its heading` and a
                    line or two about it
snippets/guide/     the code of the pages written by hand, taken in with `--8<-- "App.tsx"`
snippets/tsconfig.json  holds all of it to the types of ../finui and ../finmotion
tools/              components.mjs writes the pages (finui.mjs, finmotion.mjs), reading types.mjs, writing markdown.mjs
docs/assets/        screenshots/, logo.svg, fonts/ (Inter and JetBrains Mono, OFL, licences beside them), extra.css
docs/javascripts/   sheet-drag.js: on a phone, a drag closes the menu sheet and a tap on the bar opens the menu
hooks/              patch_notes.py: the Patch notes pages, written at build time from FinStats' CHANGELOG.md
tools/build-site.py the whole site with every version, the one script CI and a machine both run
```

Every build reads FinStats' `CHANGELOG.md` for the Patch notes, so it needs FinStats beside this checkout
(`../finstats`, or `FINSTATS_DIR`) with its tags.

## Versions and patch notes

- **Every FinStats release has a branch here named after it** (`1.0.0` to `2.4.1`, no `v`): the documentation as it
  was for that release, an ordinary docs tree that builds by itself, published at `finstats.no/X.Y.Z/` with a banner
  that names the newest release and `noindex`. The header's version selector lists exactly these branches (newest
  first), after the root (`main`, titled with FinStats' newest release) and Dev. The newest release's branch is not
  built twice: the root is its documentation. `tools/build-site.py` finds them by name (`X.Y.Z` exactly) and writes
  `versions.json` from that list, so a branch is all a version needs to be listed.
- **A version branch carries no workflow and no build script**: only `main`'s copy builds the site, so an old copy
  can never publish it. A correction on one is published by the next push to `main` or `dev`, or by Run workflow.
- **The release step.** When FinStats X.Y.Z is out and `dev-X.Y.Z` has been merged into `main`, branch `X.Y.Z` is made
  from that `main`, its version commit added (`extra.finstats_version: "X.Y.Z"`, `site_url` and `edit_uri` for
  `/X.Y.Z/`, the workflow and `tools/build-site.py` removed, the README's line saying what the branch is; the 2.4.1
  branch's last commit is the pattern), and it is pushed together with `main`. Nothing else: until the next release it
  is the root, after it `/X.Y.Z/`. A release tag without a branch is named in the build's warnings.
- Where each existing branch came from is in its version commit's message: 2.2.0 to 2.4.1 from this repository's
  history (the commit that documented each release), 1.0.0 to 2.1.2 written by hand from that release's README and
  `docs/` (and `CONTRIBUTING.md`, `SECURITY.md`), in today's look, saying nothing that release did not have; 2.1.2 is
  the model the older ones are made from.
- **The Patch notes are never copied here**: `hooks/patch_notes.py` writes them at build time from FinStats'
  `CHANGELOG.md` at its newest release tag (`FINSTATS_NOTES_REF` names another; the dev build reads FinStats' `dev`),
  one page a series and an index, each release's heading linkable as `#vX.Y.Z`, under FinStats → Patch notes. A
  version branch's notes stop at its own release.

## The pages written from source

`docs/finui/components/`, `docs/finmotion/react/` and `docs/finmotion/{parts,classes,functions}.md`, and their place in
`mkdocs.yml`'s nav (between the `# components` and `# pieces` markers), are written by `tools/components.mjs` from the two
libraries beside this repository (`FINUI_DIR`, `FINMOTION_DIR` name others; each needs its `npm ci`). **Never edit one by
hand**: run the script after a change to FinUI or FinMotion and commit what it writes in the same sitting.

- The example is `examples/<name>.tsx`, as it stands; when to use it, when not, its states and its accessibility are the
  gallery's `meta` (`gallery/<name>.tsx`); the props are the types, each with its comment, else the gallery's words. So a
  wrong word is put right there. `--gaps` names the props nobody has said anything about.
- **Code on any page is a file that is type-checked**: a component's further examples go in `snippets/finui/`, a guide's in
  `snippets/guide/`. Only shell, JSON, CSS and a line of configuration are written into a page.
- The install pages were followed word for word in a new Vite and a new Next.js project (`FINUI_SITE` and `FINMOTION_SITE`
  point the installers at a site built locally). Do it again when they change.

## The rules

- **A page changes with what it describes.** A change to FinStats, FinUI or FinMotion that a page here describes comes
  with a commit here in the same sitting, never later.
- **`main` is what is released**, because a push to it publishes at finstats.no. Pages for a version not yet released wait on
  a local branch named like FinStats' own (`dev-2.5.0`), are pushed as `dev` and are merged with the release. `dev` is
  published too, at finstats.no/dev/: marked as not released, kept out of search engines, and with FinUI's and FinMotion's
  addresses pointing at their own `/dev/`. Pages takes one site at a time, so the workflow and `tools/build-site.py` are
  the same files on both branches, and every push to either builds all of it: both, and every version branch. The
  header's version selector switches between them on the same page: it is Material's own (`extra.version` in
  `mkdocs.yml`, the same on every branch, no `mike`), and reads the `versions.json` the build writes at the site's root,
  so it is absent under `mkdocs serve`.
- **`docs/finstats/api.md` is the HTTP contract the FinStats UI is written against**: an endpoint and its entry change
  together. FinStats' local QA reads it from here (`../docs/docs/finstats/api.md`) and fails on a route it does not list.
- **The privacy and security promises are promises.** `finstats/privacy.md`, `finstats/security.md` and the sentences on
  outbound connections must stay true to the code; a new outbound destination in FinStats appears in them in the same
  change that adds it (FinStats' `outbound.rs` names the same sentences).
- **The "How FinStats is built" note** on `finstats/index.md` repeats the blockquote in FinStats' README: test-first,
  reviewed, `cargo test` in CI, each release run against a real server. If one of those stops being true, both change.
  It names no model version.
- **Docs point at the published image** (`ghcr.io/finstats/finstats`), never a locally built tag; FinStats' QA checks
  `finstats/install.md` and `finstats/imports/jellystat.md` for it.
- **Screenshots show invented data only** (people, titles, artwork, addresses: "alice", "Big Buck Bunny",
  `192.168.1.10`, `203.0.113.0/24`). FinStats' `qa/run.sh screenshots` writes them into `docs/assets/screenshots/` here
  from its demo data; look at them before committing.
- **Nothing from another host.** The theme is `font: false` and the fonts are bundled, as FinStats bundles its own; the
  site may link out but loads nothing from elsewhere.
- The colours in `assets/extra.css` are FinUI's (`tokens.css`): washi paper by day, Obsidian by night. The layout is the
  PyDeck docs' (the owner's decision, 2026-10-28): a hero front page with cards, rounded panels, and on a phone the bar
  at the bottom with the menu and search rising from it as sheets. The cards' icons are Material's SVGs written into
  the page (`pymdownx.emoji`); use only `:material-…:` and `:octicons-…:` there, since a real emoji would load Twemoji
  from a CDN.

## Logos

The logos' masters, their PNGs and the brand guidelines live in the branding repository (`../FinBranding`).
This repository keeps byte-identical copies of the SVGs it serves, `docs/assets/logo.svg`, `mark-light.svg` and `mark-dark.svg`: the rounded tile for the README and the favicon, the bare marks for the header; and each project's own tile (`finstats-logo.svg`, `finui-logo.svg`, `finmotion-logo.svg`) at the top of its section. A logo changes
there first and is copied here in the same sitting; no other logo file (a `logo/` folder of PNGs) belongs here.

## No em-dashes

**No em-dash is used anywhere in the fin\* repositories on GitHub** (FinStats, FinUI, FinMotion, docs): not in pages,
code, comments or commit messages (the owner's decision, 2026-10-07). Where a sentence wants one, rewrite the sentence:
a full stop, a colon, a semicolon, commas, parentheses or a joining word. Another dash in its place (a hyphen, an en
dash, two hyphens) or an escape for the character is not a rewrite. The Pages workflow refuses one.

## Git conventions

The same as FinStats:

- Conventional-commit subjects with a scope where one fits: `docs(finstats):`, `docs(finui):`, `docs(finmotion):`,
  `ci:`, `chore:`. The subject says what changed; the body says why.
- **No LLM attribution of any kind**: no `Co-Authored-By:` for Claude or any model, no session link, no "Generated with…"
  line, in a commit message or anywhere else, whatever a tool defaults to.
- One logical change per commit, standing on its own; commit as work lands.
- **Never push unless explicitly told to.** A push to `main` or `dev` publishes the site.
- One commit identity, the repository's usual author.

## This repository is public

Pages, screenshots and commit messages use invented data only, never a value from a real server.

## Licensing

GPL-3.0-only, as FinStats, FinUI and FinMotion (`LICENSE`). The fonts are OFL-1.1 with their licences beside them.
