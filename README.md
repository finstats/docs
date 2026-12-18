<p align="center"><img src="docs/assets/logo.svg" width="88" height="88" alt=""></p>

# FinStats docs

> **This branch is the documentation of FinStats 2.4.1**, as it was when that release came out, published at
> [finstats.no/2.4.1](https://finstats.no/2.4.1/) by `main`'s workflow. It changes only to put something right; what comes
> next is written on `main` and `dev`.

The documentation for [FinStats](https://github.com/finstats/finstats), [FinUI](https://github.com/finstats/finui) and
[FinMotion](https://github.com/finstats/finmotion), published at **[finstats.no](https://finstats.no/)**.

Every page is Markdown under `docs/`, built with [MkDocs](https://www.mkdocs.org) and
[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/). The Pages workflow builds the site on every pull
request and publishes it on every push to `main`.

## Writing a page

```sh
pip install -r requirements.txt
mkdocs serve                  # http://127.0.0.1:8000, reloads as you save
mkdocs build --strict         # what CI runs: a broken link, a missing anchor or a page left out of the nav fails it
python3 tools/build-site.py --out _site   # the whole site as finstats.no serves it, every version included
```

A build needs [FinStats](https://github.com/finstats/finstats) checked out beside this repository (`../finstats`, or
`FINSTATS_DIR`), with its tags: the Patch notes are read from its `CHANGELOG.md`.

## Versions

Each FinStats release has a branch here named after it (`1.0.0`, ..., `2.4.1`) holding its documentation as it was.
When a release comes out, its branch is made from `main` once that release's pages are merged there, and pushed with
it; the header's list then has it, and nothing else needs to change. A version branch carries no workflow: `main`'s
build publishes every one of them.

- A new page goes into `nav` in `mkdocs.yml`.
- A component's page is written from its source: its words, its props and its example are changed in FinUI or FinMotion, and
  more examples are files in `snippets/`. A page that begins with "Written by tools/components.mjs" is not edited by hand.
- Pictures go under `docs/assets/`. Screenshots show invented data only (people, titles, addresses), never a real
  server's.
- A page that describes behaviour changes in the same sitting as that behaviour: link the pull request here to the one
  in the code's repository.

- A new page goes into `nav` in `mkdocs.yml`.
- Pictures go under `docs/assets/`. Screenshots show invented data only (people, titles, addresses), never a real
  server's.
- A page that describes behaviour changes in the same sitting as that behaviour: link the pull request here to the one
  in the code's repository.

## Layout

```
docs/index.md       the front page
docs/finstats/      finstats: getting started, settings, imports, security, the HTTP API, contributing
docs/finui/         FinUI
docs/finmotion/     FinMotion
docs/assets/        screenshots, the logo, the bundled fonts and the site's CSS
```

## Licence

GPL-3.0-only, as FinStats, FinUI and FinMotion (`LICENSE`). The bundled fonts are under the SIL Open Font License 1.1;
their licences are beside them in `docs/assets/fonts/`.
