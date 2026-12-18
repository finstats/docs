<p align="center"><img src="docs/assets/logo.svg" width="88" height="88" alt=""></p>

# FinStats docs

The documentation for [FinStats](https://github.com/finstats/finstats), [FinUI](https://github.com/finstats/finui) and
[FinMotion](https://github.com/finstats/finmotion), published at **[finstats.no](https://finstats.no/)**.

Every page is Markdown under `docs/`, built with [MkDocs](https://www.mkdocs.org) and
[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/). The Pages workflow builds the site on every pull
request and publishes `main` at [finstats.no](https://finstats.no/) and `dev`, the pages of the next version, at
[finstats.no/dev](https://finstats.no/dev/). A choice in the header switches between the two and stays on the same page
when the other one has it.

## Writing a page

```sh
pip install -r requirements.txt
mkdocs serve                  # http://127.0.0.1:8000, reloads as you save
mkdocs build --strict         # what CI runs: a broken link, a missing anchor or a page left out of the nav fails it
node tools/components.mjs     # writes the pages of FinUI's components and FinMotion's pieces, from ../finui and ../finmotion
```

- A new page goes into `nav` in `mkdocs.yml`.
- A component's page is written from its source: its words, its props and its example are changed in FinUI or FinMotion, and
  more examples are files in `snippets/`. A page that begins with "Written by tools/components.mjs" is not edited by hand.
- Pictures go under `docs/assets/`. Screenshots show invented data only (people, titles, addresses), never a real
  server's.
- A page that describes behaviour changes in the same sitting as that behaviour: link the pull request here to the one
  in the code's repository.

## Layout

```
docs/index.md       the front page
docs/finstats/      finstats: getting started, settings, imports, security, the HTTP API, contributing
docs/finui/         FinUI; components/ is written by tools/components.mjs
docs/finmotion/     FinMotion; react/, parts.md, classes.md and functions.md are, too
snippets/           the code the pages show, type-checked against FinUI and FinMotion
docs/assets/        screenshots, the logo, the bundled fonts and the site's CSS
```

## Licence

GPL-3.0-only, as FinStats, FinUI and FinMotion (`LICENSE`). The bundled fonts are under the SIL Open Font License 1.1;
their licences are beside them in `docs/assets/fonts/`.
