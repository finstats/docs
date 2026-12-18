# Contributing to FinStats

Thanks for wanting to help. FinStats is a small project with a narrow idea of itself, and this page tells you
how to report a problem, suggest something, or send a change that is likely to be merged. Everyone taking part
is expected to follow the [code of conduct](https://github.com/finstats/finstats/blob/main/CODE_OF_CONDUCT.md).


## Ways to help

You do not have to write Rust. Useful contributions, roughly in order of how often they are needed:

- **A good bug report.** Especially from setups unlike the maintainer's: another Jellyfin version, ARM
  hardware, a reverse proxy, rootless Docker, a NAS, a big library, unusual clients.
- **Telling us where the docs lost you.** If these pages or the README made you guess, that is a bug in them: [open an issue on the docs](https://github.com/finstats/docs/issues).
- **A fix** for something in the [issue list](https://github.com/finstats/finstats/issues).
- **A feature**, after talking about it first (see below).
- **Answering a question** in [Discussions](https://github.com/finstats/finstats/discussions), or showing how you
  run it. Other people's setups are the best documentation.

A question about installing or running FinStats belongs in
[Discussions → Q&A](https://github.com/finstats/finstats/discussions/categories/q-a), not in an issue.

## What FinStats is, and what it will not become

Knowing this saves you from building something that cannot be merged.

- **Read-only towards Jellyfin.** FinStats never changes anything on your server and never starts a scan.
  It writes in two places only: creating its own API key during setup, and the administrator's "Fetch missing
  portraits" job (`portraits.rs`). Any new write needs the owner's decision.
- **Light.** One binary, a bundled SQLite database, under 100 MB of memory. No database server, no queue, no
  cache service. A change that needs a second container will not be merged.
- **Private.** No telemetry, no accounts, nothing loaded from other hosts. By default the only request it makes
  to anything but your Jellyfin is an anonymous "what is my IP" lookup, made once and switchable off; the one other, downloading
  a geolocation database for the Security map, stays off until the owner asks for it, and addresses are always looked up
  locally. Notifications are the one thing FinStats sends rather than reads, and only to destinations the owner enters, only the
  events ticked for each, and without addresses unless that destination asked for them. Settings → System → Outbound connections lists every
  destination, so a new one cannot be added quietly: it shows up there. The [privacy page](privacy.md), the
  README and the [security model](security.md) state these things as promises; a change that would make one of
  those sentences untrue has to change the sentence too, and will be looked at very hard.
- **A small web UI.** It is TypeScript and JSX, written as React and run on Preact, on FinStats' own
  [FinUI](../finui/index.md) and [FinMotion](../finmotion/index.md), and built in one step by esbuild. Nothing else runs in
  the page, and nothing comes from a CDN. Please do not add a UI library, a state library or a second build tool.
- **Few dependencies.** Every crate is something to audit and keep alive. Adding one needs a reason, and a
  GPL-3.0-compatible licence. It also needs its licence recorded: run `python3 tools/make-third-party.py`
  (after `cargo fetch`, and `npm ci` in `ui/`) and commit the updated `THIRD-PARTY.json` with the change. `cargo test` fails while
  that file does not cover every package in `Cargo.lock` and every one the web UI ships, and the app shows the result under
  **Settings → System → Licences**.
- **Personal where it matters.** The recap is one person's year; the server's year (for administrators) ranks
  and names nobody, and no card ever names anybody else. Permissions are enforced on the server, never only in the UI.

## Reporting a bug

[Open a bug report](https://github.com/finstats/finstats/issues/new?template=bug_report.yml). The form asks
for what is needed; the two things that matter most:

- **The FinStats version** (bottom right of every page, or the Patch notes tab) and **how you run it**
  (which image tag, or from source).
- **The log** around the moment it went wrong: `docker logs finstats`. For more detail, start it with
  `-e RUST_LOG=finstats=debug`.

**Look at what you paste before you post it.** Logs and screenshots contain user names, titles, device names
and IP addresses of the people on your server. Blur or replace them. **Never attach** `finstats.db`, a
FinStats backup or a Jellystat export: each is a complete viewing history, and the database also contains
your Jellyfin API key. If a maintainer needs data to reproduce something, they will ask for the smallest
piece that shows it.

## Suggesting a feature

[Open a feature request](https://github.com/finstats/finstats/issues/new?template=feature_request.yml) and
describe **the question you could not answer** ("which of my users still use the old Android app?") rather
than the screen you imagine. There is often a smaller way to answer it, sometimes with data FinStats
already has.

Not sure yet whether it is a feature? Think out loud in
[Discussions → Ideas](https://github.com/finstats/finstats/discussions/categories/ideas) first. For anything bigger
than a bug fix, please **talk before you build**. It is no fun to review, or to write, a
large pull request that does not fit.

## Reporting a security problem

Please **do not open a public issue** for a vulnerability. See [reporting a vulnerability](reporting-security.md) for how to
report it privately.

## Your first change

```sh
# fork on GitHub, then:
git clone https://github.com/<you>/finstats.git && cd finstats
git config core.hooksPath .githooks        # refuses databases, backups and secrets; do this once per clone
git switch -c fix/what-you-are-fixing

(cd ui && npm ci && npm run build)         # the web UI, before any cargo command
FINSTATS_DATA_DIR=./data FINSTATS_BIND=127.0.0.1:8088 cargo run
```

Open <http://127.0.0.1:8088> and point it at a Jellyfin server. You need a current stable Rust (edition 2024,
and the crates in `Cargo.lock` want 1.95 or newer) and Node.js 22 or newer, which builds the web UI; SQLite is bundled. The
built UI (`web/assets/js/`) is made, not committed. FinUI and FinMotion come through Cargo, at the commits `Cargo.toml`
names.

While you work on the web UI (`ui/src/`), leave `npm run dev` running in `ui/`: it builds again at every change, and with
`cargo run` a browser refresh shows it, since debug builds read `web/` from disk. `npm run check` there checks the types.
Rust changes need a restart. Release builds and the Docker image compile the UI and `CHANGELOG.md` in, so
they need a rebuild. To start over, stop FinStats and delete the data directory. `RUST_LOG=finstats=debug`
shows what the collector and the syncs are doing.

[`CLAUDE.md`](https://github.com/finstats/finstats/blob/main/CLAUDE.md) explains how the code is organised and why; the [HTTP API](api.md) is the
HTTP contract.

## The QA suite

Beside the unit tests, FinStats has a release gate in [its own repository](https://github.com/finstats/qa), shared with
FinUI and FinMotion: one folder per project. It starts throwaway instances on invented data, against pretend Jellyfin,
Sonarr, Radarr and Seerr servers, and checks every endpoint, every permission, every page in a real browser at desktop
and phone width, the live socket, wrong data from Jellyfin, an update from the published release and the image as a
stranger runs it. Clone it beside FinStats and link it in:

```sh
cd ..                                            # from finstats: the QA repository goes beside it, not inside
git clone https://github.com/finstats/qa.git
qa/link.sh                                       # finstats/qa -> ../qa/finstats
npm --prefix qa/finstats install
cd finstats && qa/run.sh                         # the everyday gate; qa/run.sh api, qa/run.sh browser and so on for one stage
```

It needs a Chromium-family browser (`QA_BROWSER=/path` if it is not found), `sqlite3`, and Docker for the image stage.
The FinUI and FinMotion stages want those repositories beside FinStats too. CI runs the same gate on every push and
pull request, as a job that may fail: a new feature often lands here before its checks land there. A change that
something only a browser or a running server can show comes with its check in a pull request to the QA repository.

## A local Docker setup

FinStats only reads from Jellyfin (unless you run Fetch missing portraits), so developing against your real server is safe. A throwaway one is still
nicer: you can create users, break things and reset it without anyone noticing. This runs your working tree
as an image next to a throwaway Jellyfin, on a private network, with its own data folder. Nothing here
touches a production container or its data. Compose is not needed.

```sh
# 1. a network, so the containers find each other by name
docker network create finstats-dev

# 2. a throwaway Jellyfin (two or three short media files are plenty)
docker run -d --name jellyfin-dev --network finstats-dev -p 127.0.0.1:8097:8096 \
  -v jellyfin-dev-config:/config -v jellyfin-dev-cache:/cache \
  -v /path/to/a/few/media/files:/media:ro \
  jellyfin/jellyfin

# 3. your working tree as an image
docker build -t finstats:dev .

# 4. run it: another port, another data folder, debug logging
docker run -d --name finstats-dev --network finstats-dev -p 127.0.0.1:8089:8080 \
  -e TZ=Europe/London -e RUST_LOG=finstats=debug \
  -v "$PWD/data-dev:/data" \
  finstats:dev
```

1. Open <http://localhost:8097> and click through Jellyfin's own first-run wizard: create an administrator,
   add `/media` as a library.
2. Open <http://localhost:8089>. The setup code is at the end of the start-up line in `docker logs finstats-dev`.
   In FinStats' setup the Jellyfin address is **`http://jellyfin-dev:8096`**:
   the container's name and Jellyfin's *internal* port, not `localhost` and not 8097. Inside a container,
   `localhost` is the container itself; this is the most common way to get "Could not connect".
3. Play something in the Jellyfin web client. It appears on the FinStats dashboard within a second or so.
   Pause, skip and switch subtitles to get a timeline.

After a change: `docker build -t finstats:dev . && docker rm -f finstats-dev`, then step 4 again, and
`docker logs -f finstats-dev`. Dependencies are cached in a layer of their own, so a rebuild compiles only
FinStats unless you touched `Cargo.toml` or `Cargo.lock`.

Things that trip people up:

- Jellyfin accepts connections a few seconds before it is ready. "Did not answer like a Jellyfin server"
  right after starting it means: wait a moment.
- `data-dev/` is created by Docker as root; the container takes it over on start and then runs as an ordinary
  user. Start it with `-e PUID=$(id -u) -e PGID=$(id -g)` if you want the files to be yours. It is not in
  `.gitignore`: add it to `.git/info/exclude` if you keep it inside the repository folder.
- When you change the image or its entrypoint, test on a data folder that **does not exist yet**. A folder
  that has had the right owner for weeks hides exactly the bugs strangers will hit.
- Without `TZ`, "per day" and "hour of day" are in UTC.
- An empty install is a poor place to work on charts. A Jellystat export imports headless too:
  `docker run --rm -v "$PWD/data-dev:/data" -v /path/to/backup.jsonl:/backup.jsonl:ro finstats:dev import-jellystat /backup.jsonl`.
  Never commit such a file.

Tear down: `docker rm -f finstats-dev jellyfin-dev && docker network rm finstats-dev`, plus
`docker volume rm jellyfin-dev-config jellyfin-dev-cache` and `data-dev/` for a clean slate.

## Idle resource comparison

The standalone `tools/idle_benchmark.py` command compares the idle resource use of deployments side by side.
Run it from a FinStats source checkout with Python 3.9 or newer. Each measured host needs Linux with cgroup v2,
Python 3.9 or newer, the Docker CLI and permission to inspect containers and read their host cgroups. SSH targets
use OpenSSH and your usual config aliases, keys and known hosts. Nothing needs installing or copying on the remote
host. The Docker daemon must run on the measured host through a Unix socket; remote Docker contexts, Docker Desktop
VM cgroups and cgroup v1 are unsupported.

Before sampling, let startup work settle, close browsers and check that no playback, import or library scan is running.
Record those checks, the warm-up time, configuration differences and database sizes in your notes. The tool cannot
prove a deployment is idle. It sends no application or API requests, does not restart anything, and leaves existing
healthchecks, background jobs and real traffic enabled. Other workloads on a shared host can affect results.

A local FinStats deployment and a remote Streamystats stack can be measured together:

```sh
python3 tools/idle_benchmark.py \
  --target FinStats=local --container FinStats=finstats \
  --target Streamystats=ssh:media-server \
  --container Streamystats=streamystats \
  --container Streamystats=streamystats-worker \
  --container Streamystats=streamystats-db \
  --note 'FinStats=Startup settled; no browser open; background jobs enabled' \
  --output /tmp/idle-comparison
```

Replace the invented alias and container names with yours. List **every application, worker and database container**
for each stack; there is no automatic Compose discovery. Add Jellystat in the same way, including PostgreSQL.
An SSH FinStats deployment works with `--target FinStats=ssh:media-server`. Targets run concurrently, each beginning
its window after its own connection and metadata setup; they do not start at exactly the same UTC instant.

For repeat runs, save a JSON configuration outside the repository. `ssh` is omitted or `null` for a local target:

```json
{
  "targets": [
    {
      "name": "FinStats local",
      "containers": ["finstats"],
      "version": "operator-verified version",
      "notes": "Record uptime, database size, warm-up and activity checks here"
    },
    {
      "name": "FinStats remote",
      "ssh": "media-server",
      "containers": ["finstats"],
      "ssh_options": ["IdentityFile=/path/to/key", "Port=2222"],
      "version": "operator-verified version"
    },
    {
      "name": "Streamystats",
      "ssh": "media-server",
      "containers": ["streamystats", "streamystats-worker", "streamystats-db"],
      "version": "operator-verified version"
    }
  ]
}
```

```sh
python3 tools/idle_benchmark.py --config /path/to/targets.json --output /tmp/idle-repeat-01
python3 -m unittest discover -s tools -p test_idle_benchmark.py
```

CLI options can add targets to the config or append containers and SSH options to a named target. A repeated
`--version NAME=VALUE` or `--note NAME=VALUE` replaces that label or note. Repeat `--ssh-option NAME=Key=Value`
for OpenSSH options such as `IdentityFile`, `Port` or `ProxyJump`; quote a whole argument containing spaces.
SSH config and options are trusted operator configuration and may execute commands just as a normal SSH invocation
can. Password prompts are disabled; no host-key checks are disabled. Configure access before starting a run.

For a deployment already playing media, add `--scenario playback`. This labels raw events, summary JSON, comparison
heading and command output as playback instead of idle. It does not start a stream or query an application's API.
Start and verify playback yourself before the window, record the observed stream count and play method in `--note`,
and check them again after it. The scenario is operator-declared; avoid adding validation traffic inside the sampling
window. With no option, `--scenario idle` is the default. Private film/user/device names belong only in local notes,
never in public benchmark input or README captions.

The defaults are `--duration 300 --interval 10 --timeout 5`: a baseline plus 30 interval endpoints, with a five-second
limit for each host command. Duration must be an exact multiple of interval. Output must be a new directory; existing
results are never overwritten. The directory is created with mode 0700 and its files with mode 0600. Ctrl-C preserves
received samples and writes partial summaries. The controller bounds collection time and reaps its children; a remote
agent stops when its SSH input closes, after any bounded host command already in progress.

Each run writes:

- `samples.jsonl`: raw metadata and endpoints, including image references and IDs, OCI version/revision labels, container
  start times, restart counts, cgroup identities, limits, CPU counters, memory counters and optional init-process RSS.
- `samples.csv`: per-container and full-stack CPU deltas and memory bytes, with status and invalid interval reasons.
- `summary.json`: timing, host metadata, operator version labels and notes, per-container and stack statistics, valid
  coverage counts and collection issues.
- `comparison.md`: a table ready for README review, followed by coverage, deployment notes and methodology caveats.

Exit status is 0 only for a complete readable run, 1 for incomplete collection, 2 for invalid arguments or output errors,
and 130 for interruption. Do not treat a failed target as zero usage. A readable memory endpoint remains useful even
when its preceding CPU interval is invalid. If any stack member is missing, stack memory is unavailable for that
endpoint and CPU is unavailable for adjoining intervals. Restarts, replacements and counter resets also invalidate CPU
intervals; the sampler never bridges those gaps. Two names resolving to one container invalidate stack totals.
Missed endpoints are marked rather than sampled rapidly to catch up. Inspect reads are sequential within an endpoint;
raw scheduling lag and read durations show sampling overhead. Cgroup paths must match the container's full ID.
Each CPU counter has its own monotonic read timestamp. Stack counters use the mean member read timestamp as a
representative endpoint, an estimate across sequential reads; CPU windows without overlap are unavailable. Inspect
delays therefore do not stand in for counter-read times. Keep the raw read skew beside a published comparison.

CPU is percent of **one logical core**, so 100% means one fully occupied core and a multithreaded stack can exceed 100%.
The mean is weighted by covered seconds; the median and peak describe individual readable intervals. CPU seconds are
a lower bound when any interval is unavailable. No valid CPU intervals means `n/a`. Working set is
`max(0, memory.current - memory.stat inactive_file)`, matching Docker's cgroup v2 cache subtraction; anonymous RAM is
`memory.stat anon`. Memory means and ranges include the baseline and every readable endpoint. MiB means 1,048,576
bytes. Init-process RSS is retained only as context, not added up as stack memory.

Known images are probed for program versions **before the baseline**, with fixed read-only Docker exec commands:
FinStats `finstats --version`, Jellystat `/app/package.json`, Streamystats `/app/apps/nextjs-app/package.json`, and
PostgreSQL `postgres --version`. Bounded package reads retain only validated versions and provenance. There are no
arbitrary probe commands or application requests. Use `--program NAME=finstats`, `jellystat` or `streamystats` to select
the first container's app kind; `auto` is the default and `none` disables probing. Other components are inferred from
known image names. A worker with no fixed source remains unavailable. Probing needs Docker exec permission and the
fixed `head` utility for package reads inside the image; a missing tool is reported as an unavailable source. Summary
format 2 separates `version`, `version_provenance` and `operator_version_label`; the Markdown cell names the source.
Malformed agent version metadata preserves the supplied label and partial artifacts, and collection deadlines include
probe startup time.

Version arguments are operator labels; observed versions take precedence in the summary, while the label is retained
separately. Runtime CLI and application-package provenance are distinguished, and package versions are not proof of
an immutable release tag. Verify them against the retained image references, image IDs and available OCI
labels before publishing. Review artifacts before sharing: they include host and deployment metadata, even though the
tool does not collect container environment variables or application data. Keep raw runs locally and publish only
reviewed summaries. Fresh measurements need their own dates and context; historical runs are not current results.
Different hardware, uptime, caches, data and settings make this an **observational deployment comparison**, not a
controlled version regression test. No CPU multiplier is applied across hosts. Include the generated caveats beside
any README table and repeat the run to understand variability.

The default Python tests use invented counters and local fixtures. To exercise Docker's actual metadata templates,
`FINSTATS_BENCHMARK_DOCKER_TESTS=1 python3 -m unittest discover -s tools -p test_idle_benchmark.py` opts into a stopped
throwaway container from an already cached `alpine:3.22` image. It tests missing healthcheck/label metadata and removes
only the container IDs it created; it does not start them or inspect an existing application's environment.

The README's single combined SVG is generated from reviewed, sanitized public idle and playback projections in
`.github/idle-benchmark.json` and `.github/playback-benchmark.json`. `python3 tools/make-benchmark-chart.py` updates
`.github/benchmark.svg` and its accessible README text/captions; `--check` detects stale output. Public format 2 requires
complete coverage, observed version provenance, finite mean/P90/peak values and the tested FinStats revision. Original
UTC labels are retained; whole-second endpoint precision allows a one-second difference from monotonic duration.
The single app-focused panel pairs idle/playback rows under CPU and RAM columns, with one complete theme background.
Both scenarios must identify the same tested FinStats revision/application stacks and share zero-based axes. Solid bars show mean, vertical ticks nearest-rank P90,
and dots highest observed values. P90 is rank 27 of 30 valid CPU intervals and rank 28 of 31 readable memory endpoints
for the default run. CPU peak is the highest ten-second interval average, not an instantaneous spike; RAM peak is the
highest endpoint. Light defaults and a dark media palette work without `light-dark()` support. Keep raw samples,
private deployment metadata and real media titles outside the public input. The date, differing warm-up and caches,
unverified application versions and any stale image labels must remain documented beside the graph.

## Automated throwaway playback

`tools/playback_benchmark.py` adds a real DirectPlay workload on **new disposable servers**. It never accepts an
existing Jellyfin address or tracker container, so it cannot send playback reports to your household's server. This
is separate from observing existing deployments with the idle sampler above.

Requirements are Linux cgroup v2, Docker, Python 3.9 or newer, local ffmpeg with H.264/AAC encoding, and explicitly
cached Jellyfin and FinStats images. Obtain the official Jellyfin image and build or obtain the FinStats image before
running the tool. It uses `--pull=never` and does not fetch images itself. Choose the exact references you want to test:

```sh
python3 tools/playback_benchmark.py \
  --jellyfin-image jellyfin/jellyfin:12.4 \
  --finstats-image FinStats=finstats:latest \
  --output /tmp/playback-comparison
```

The image reference in this example is an operator selection, not a recommendation to replace your installed server.
The tool starts new instances using those images, not your existing containers. Repeat `--finstats-image LABEL=IMAGE`
to compare locally cached FinStats versions at the same time. Each gets a fresh database and the same generated movie
and user. `--streams 1` is the default; up to four separate client sessions are supported.

The command generates a 320×180, 12 fps H.264/AAC test movie before measurement. It creates an internal Docker network,
new Jellyfin and FinStats containers, private scratch mounts and a loopback HTTP forwarder to its own Jellyfin. No
container port is exposed publicly and the internal network has no external route. Every created container has a
2 CPU, 1 GiB RAM and 256 PID limit. It creates a generated user and movie library, waits for FinStats to read them,
then settles for `--warmup 30` seconds. Current Authorization headers are used. Setup waits for a complete server ID/version and an explicit unfinished
wizard, then rereads identity after setup; an early partial public-status object is not readiness. After adding the
generated library it waits for the initial scan to become idle and requests a fresh scan, so an older in-flight scan
cannot leave the new movie unread.

Local ffmpeg clients fetch **actual movie bytes over Jellyfin HTTP and decode them in real time**. Playback positions
come from ffmpeg progress. DirectPlay must be negotiated successfully; no transcoding is requested or claimed. Clients
send start and periodic progress reports, pause by suspending the actual decoder at one third of the measurement
window, resume after one sampling interval, then stop two intervals before the end. Those last intervals measure the
stopped tail. The full-window mean therefore covers several phases, not steady active playback alone. Phase events
and sample UTC timestamps let you inspect the individual periods.

Defaults are a 300-second window, 10-second resource intervals and progress reports every five seconds. A short
functional smoke uses the same real media and APIs:

```sh
python3 tools/playback_benchmark.py \
  --jellyfin-image jellyfin/jellyfin:12.4 --finstats-image FinStats=finstats:latest \
  --duration 24 --interval 2 --warmup 3 --progress-every 1 \
  --output /tmp/playback-smoke
```

At least six resource intervals are required to fit play, pause, resume, stop and settling. Individual command and API
timeouts are set with `--timeout`; startup/library readiness has its own `--startup-timeout` (180 seconds by default).
Use `--ffmpeg /path/to/ffmpeg` if needed. Both tools have `--help`.

The private output directory contains `scenario.json` (images, generated-media hash and size, phase schedule, decoded
positions, aggregate history validation and completion status), `playback-events.jsonl` (actual client phase/progress
events), `resources.json` (owned Docker IDs and label for cleanup diagnosis), and `resources/` with the idle sampler's
raw JSONL, CSV, summary JSON and comparison. The top-level `comparison.md` states the playback workload and its limits.
A successful run requires resource coverage, real decoded progress, completed phases and each FinStats database's
closed play plus start/pause/resume/stop events. Failure keeps available evidence and exits unsuccessfully. A small
smoke proves the harness works; it is not a publishable production performance comparison.

Tracker totals exclude the disposable Jellyfin, local ffmpeg clients and loopback forwarder. Their CPU, I/O and cache
cost can still influence the host. This tests a tiny fresh library with generated media, not your production data,
transcoding, browser load or a realistic mix of many titles. Existing healthchecks and scheduled jobs stay enabled.
Do not combine unrelated SSH idle samples with this workload and call them playback results. An external Jellystat or
Streamystats stack must be separately provisioned against the **same disposable Jellyfin** before it is a comparable
participant; this controller does not provision those stacks or reconfigure existing services.

Run this on a trusted development host. Other local users can reach loopback ports, and ffmpeg's process arguments
include the short-lived generated Jellyfin token. Docker receives credentials through a temporary 0600 env file that
is removed after container creation; Docker administrators can still inspect a container's environment. Only this
run's disposable credentials are used, and its scratch server and credentials are removed afterward.

On completion, failure, Ctrl-C, SIGTERM or SIGHUP, the tool stops decoders, sends final stop reports where possible and removes only
its captured Docker IDs after verifying its unique run label. Scratch credentials, media and databases are then removed.
If Docker or scratch cleanup fails, `scenario.json` still records the retained scratch directory and cleanup issues.
Previous TERM/HUP signal handlers are restored when the command returns. `resources.json` retains the
run ID and exact container/network IDs so an interrupted run can be inspected and cleaned up manually. Before removing
anything manually, verify its `no.finstats.playback-benchmark` label matches that run ID. No broad container-name or
label deletion is performed automatically. SIGKILL or host failure cannot run cleanup.

## Rules for a change

Short, because each one exists for a reason that has already cost somebody an evening:

1. **Do not run `cargo fmt`.** The code is deliberately not rustfmt-formatted; it would rewrite every file
   and bury your change. Match the style around you.
2. **Tests pass, and you add one when you fix a bug.** `cargo test`, and `npm run check` in `ui/` for the types.
   `cargo clippy --all-targets` has about 20 style warnings; add no new ones. Every commit that touches Rust builds and
   passes on its own.
3. **Look at it like a user.** UI changes: at desktop width *and* around 390 px, as an administrator *and* as
   a user without permissions. Anything a browser downloads: test it the way a browser asks
   (`curl -H 'Accept-Encoding: gzip'`), not with bare `curl`. Anything about the image: on a data folder that
   does not exist yet, not on one that has had the right owner for weeks.
4. **Permissions are decided on the server.** Hiding a button is cosmetic. Statistics go through `Scope` →
   `Cond` in `stats.rs`; IP addresses need `see_network`, file paths `see_server`, other people's rows
   `see_everyone`.
5. **Released migrations are immutable.** Add a new entry to `MIGRATIONS`; never edit or reorder one. A new
   table holding something Jellyfin cannot give back also goes into `backup::TABLES`.
6. **Library reads must ask for real items** (`CollapseBoxSetItems=false`, `ExcludeLocationTypes=Virtual`).
   Whatever a read does not return is marked as removed, so a query that hides items loses data.
7. **What comes from a server reaches the page as a child in JSX**, or as an address that is checked, never as
   markup: no `innerHTML`, no `dangerouslySetInnerHTML`. Build with [FinUI's components](../finui/components/index.md)
   before inventing one; a table is a `<DataTable>`. Every text goes through `t('…')` and has its key in the catalogues.
8. **An endpoint and its [HTTP API](api.md) page change together.** The page lives in
   [the docs repository](https://github.com/finstats/docs) (`docs/finstats/api.md`): open a pull request there beside
   the one here, and link the two.
9. **Invented data only.** Code, tests, docs, screenshots and commit messages never contain anything from a
   real server. Use "alice", "Big Buck Bunny", `Europe/London`, `192.168.1.10`, and the documentation ranges
   (`203.0.113.0/24`, `198.51.100.0/24`) for public addresses. This repository is public and its history is
   permanent.
10. **Leave `CHANGELOG.md` and the version in `Cargo.toml` alone.** A test ties the two together, and the
    changelog is the in-app Patch notes, written at release time. Say in your pull request what a user will
    notice, in one or two plain sentences; that becomes the patch note.
11. **Documentation lives in [its own repository](https://github.com/finstats/docs)**, published as this site.
    A change that a page here describes comes with a pull request there; FinStats itself keeps only its README, this
    project's short `CONTRIBUTING.md` and `SECURITY.md`, and the patch notes.
12. **A check for what only a running FinStats shows goes in [the QA repository](https://github.com/finstats/qa)**,
    in its `finstats/` folder, with the same invented data. Link the two pull requests.

## Commit messages

[Conventional commits](https://www.conventionalcommits.org), with a scope where one fits:

```
fix(import): stop counting Live TV channels as movies

Jellystat has no item type, so imported channels were guessed to be films and
showed up in "top movies". A video that is not in the library and has no
container is a channel.
```

- Types in use: `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `build`, `ci`, `chore`.
- The **subject** says what changed, in the imperative, without a full stop. The **body** says *why*: what was
  wrong, what you found, what you decided against. The diff already says how.
- **One logical change per commit**, however many files it touches. A fix you noticed on the way is its own
  commit. Documentation may follow as a separate `docs:` commit.
- No attribution lines for tools or models (`Co-Authored-By`, "Generated with …"). You are the author of
  what you send, however you wrote it, and you answer for it.

## Opening a pull request

1. Push your branch to your fork and open the pull request against `main`. The template has a short
   checklist.
2. **Say what a user will notice and why the change is right**, and link the issue. Screenshots for UI
   changes (with invented or blurred data).
3. CI runs the unit tests and the JavaScript check, then builds the image for amd64 and arm64. Nothing is
   published from a pull request.
4. Expect questions, and possibly a request to split or rebase. The history is kept readable on purpose: it
   is how the next person finds out why something is the way it is. Small, focused pull requests are
   reviewed first.
5. Maintainers cut releases (version, patch notes, tag); you do not need to.

## Licence

FinStats is licensed under the [GNU General Public License v3.0](https://github.com/finstats/finstats/blob/main/LICENSE) (`GPL-3.0-only`). By contributing
you agree that your contribution is licensed under the same terms, and you confirm that you wrote it or
otherwise have the right to submit it under that licence. You keep the copyright to your work.
