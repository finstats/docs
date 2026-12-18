<p align="center"><img src="docs/assets/logo.svg" width="88" height="88" alt=""></p>

# FinStats 1.6.0 docs

> **This branch is the documentation of FinStats 1.6.0**, published at
> [finstats.no/1.6.0](https://finstats.no/1.6.0/) by `main`'s workflow. It changes only to put something right; what
> comes next is written on `main` and `dev`.

FinStats 1.6.0 came out before this documentation had a repository of its own: its documentation was the README,
the `docs/` folder, `CONTRIBUTING.md` and `SECURITY.md` of [FinStats at v1.6.0](https://github.com/finstats/finstats/tree/v1.6.0). These pages say the same
in the shape the documentation has had since, and nothing that release did not have. The screenshots are the ones it
carried in `docs/screenshots/`.

```sh
pip install -r requirements.txt
mkdocs build --strict    # needs FinStats beside this checkout (../finstats, or FINSTATS_DIR) for the Patch notes
```

The site's look is `main`'s (`overrides/`, `docs/assets/`, `docs/javascripts/`); the Patch notes are written at build
time from FinStats' `CHANGELOG.md`, up to 1.6.0 (`extra.finstats_version` in `mkdocs.yml`).

## Licence

GPL-3.0-only, as FinStats (`LICENSE`). The fonts are OFL-1.1 with their licences beside them.
