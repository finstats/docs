# For developers

FinStats is written in Rust with a dependency-free web UI compiled into the binary. The interface follows the
UX patterns collected at [uxgoodpatterns.com](https://uxgoodpatterns.com): forms that validate on submit, dialogs
that close three ways, tables you can sort, states for loading, empty and failed.

```sh
git clone https://github.com/finstats/finstats.git && cd finstats
cargo build --release
FINSTATS_DATA_DIR=./data ./target/release/finstats
cargo test
docker build -t finstats:dev .          # your own image instead of the published one
```

Found a bug or have an idea? [Open an issue](https://github.com/finstats/finstats/issues).

- [HTTP API](api.md): the contract the web UI is built on
- [How Jellystat data is interpreted](imports/jellystat.md)
- [Security model](security.md)
- [Patch notes](patch-notes/index.md)

The database holds your users, their IP addresses and your Jellyfin API key, and a Jellystat
backup is a complete viewing history. Both are ignored by git. Before contributing, switch on the
bundled commit guard as a second lock:

```sh
git config core.hooksPath .githooks
```
