# AI assistants (MCP)

FinStats is an MCP server: an AI assistant such as Claude, Codex or the chat in your editor can look things up in it and
answer in your words. *How much did I watch in March? How far am I in The Rookery? Why does the living room TV transcode?
Which shows has nobody touched for a year?* MCP, the Model Context Protocol, is the standard such programs speak.

It is part of FinStats and always there, at `/mcp`. Nothing happens there without a key, and a key opens no more than you
gave it.

Since 2.5.0.

!!! warning "What an assistant reads goes to its provider"

    FinStats itself sends nothing anywhere. But whatever a tool answers becomes part of your conversation, and the
    conversation is handled by the company behind the assistant (Anthropic, OpenAI and so on), by their terms, unless the
    model runs on your own machine. With a key for everybody's data that is what other people in your house watched, and
    with **Network addresses: Read** from where. Give an assistant what you want to ask about and no more.

## Set it up

### 1. Make a key

Go to **Settings → API and MCP**. The **MCP server** card there shows your server's address, and **Make a key for an assistant** starts from a
template for this, **AI assistant**: what is playing, the history, the statistics, the recap, the library, what is coming
up and your requests, all to read, and your own watchlist, to change. It is for your own data only.

Change it before you make it if you like: take permissions away, add some, choose everybody's data (if you may see
everybody), let the key run out after a while, or allow it only from certain addresses. The key is shown once. Copy it
straight into the assistant.

Give each assistant a key of its own, so that one can be revoked without the others. See [the permissions and what each
opens](#the-tools) below.

### 2. Give it to the assistant

You need two things: the address, which is FinStats' own with `/mcp` after it, and the key, sent as
`Authorization: Bearer fs_…`.

=== "Claude Code"

    ```sh
    claude mcp add --transport http --scope user finstats https://finstats.example.com/mcp \
      --header "Authorization: Bearer fs_…"
    ```

    Then `claude mcp list` should say it is connected, and `/mcp` in a session lists the tools.

=== "Claude Desktop and claude.ai"

    **If FinStats can be reached from the internet on https**, add a custom connector: **Settings → Connectors → Add
    custom connector**, the address `https://finstats.example.com/mcp`, and the key as sign-in (**API key**, sent as
    **Authorization: Bearer**; where the dialog has only **Request headers**, choose no sign-in and add
    `Authorization` with the value `Bearer fs_…`). The connector is then in the apps and on the web. Claude calls your
    server from Anthropic's network, not from your computer, so a key that is kept to your home's addresses will not
    work there.

    **If FinStats is only reachable at home**, let Claude Desktop start a small bridge on your computer,
    [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) (not ours; it needs Node.js). In **Settings → Developer →
    Edit config**:

    ```json
    {
      "mcpServers": {
        "finstats": {
          "command": "npx",
          "args": ["-y", "mcp-remote", "http://192.168.1.10:8080/mcp", "--allow-http", "--header", "Authorization:${FINSTATS_KEY}"],
          "env": { "FINSTATS_KEY": "Bearer fs_…" }
        }
      }
    }
    ```

=== "Codex"

    In `~/.codex/config.toml`, with the key in the environment variable named there:

    ```toml
    [mcp_servers.finstats]
    url = "https://finstats.example.com/mcp"
    bearer_token_env_var = "FINSTATS_KEY"
    ```

=== "VS Code"

    In `.vscode/mcp.json`, or your user's through **MCP: Open User Configuration**. VS Code asks for the key once and keeps it:

    ```json
    {
      "inputs": [{ "type": "promptString", "id": "finstats-key", "description": "FinStats API key", "password": true }],
      "servers": {
        "finstats": {
          "type": "http",
          "url": "https://finstats.example.com/mcp",
          "headers": { "Authorization": "Bearer ${input:finstats-key}" }
        }
      }
    }
    ```

=== "Anything else"

    Any client that speaks MCP over **Streamable HTTP** and can send a header. Where it asks: the transport is HTTP (not
    stdio, not SSE), and there is no OAuth sign-in.

    ```json
    {
      "mcpServers": {
        "finstats": {
          "url": "https://finstats.example.com/mcp",
          "headers": { "Authorization": "Bearer fs_…" }
        }
      }
    }
    ```

Then ask it something. A good first one is *“Look at FinStats: what did I watch most this month?”*

### Behind a reverse proxy

If the pages work through your proxy, `/mcp` does too: it is an ordinary POST on the same port, answered with plain JSON,
with no stream held open. Three things can get in the way:

- **A sign-in page in front of FinStats** (Authelia, Cloudflare Access, basic auth) stops an assistant, which cannot fill
  it in. Let `/mcp` past it, as you may have done for `/api/calendar.ics`: FinStats asks for the key itself.
- **The `Authorization` header** has to reach FinStats. Proxies pass it on unless told to use it themselves.
- **Addresses.** A key that is allowed from certain addresses, and the one shown as its last use, are the client's own
  only when `FINSTATS_TRUST_PROXY` names your proxy. See [the security model](security.md).

Use https for anything outside your home: the key is in every request.

## The tools

An assistant is told only of the tools its key opens, and of no others. A permission you take away takes its tools along
at the next question; an assistant that kept the old list is told what is missing.

| Permission | Tools | What they answer |
|---|---|---|
| *(any key)* | `overview` | Whose key it is and what it may do, the server's date and time zone, and, as far as the key goes, the last 30 days and the libraries |
| Now playing: Read | `now_playing` | Every stream now, how it is played and how far in |
| Activity: Read | `plays`, `play` | The history with filters, a page at a time; one play with its timeline |
| Activity: Edit | `trash_play` | **Changes:** moves a play to the trash, or takes it back |
| Statistics: Read | `watch_totals`, `top`, `breakdown` | Totals over a period and the one before it; the most watched of everything; plays by month, day, person, player or resolution |
| | `playback_methods`, `viewing_habits` | Direct play, transcodes and why; when people watch, which genres, how far they get |
| | `people`, `person`, `watched_together` | Who there is; one person with streaks and progress in their shows; who watched with whom |
| Recap: Read | `recap` | A year in review |
| Library: Read | `search`, `title`, `cast_member` | Find anything by name; one title with its plays, seasons, cast and where viewers stop; one actor or director |
| | `libraries`, `library_titles`, `recently_added` | What the libraries hold and are made of; every title of one; what came in last |
| Coming up: Read | `upcoming` | Sonarr's and Radarr's calendars |
| Requests: Read | `requests` | What was asked for in Seerr, and whether it was watched |
| Downloads: Read | `downloads` | What is downloading, and what arrived or failed |
| Watchlist: Read | `watchlist` | Your watchlist |
| Watchlist: Edit | `watchlist_add`, `watchlist_remove`, `mark_seen` | **Changes:** your watchlist, and which episodes you have seen |
| Library health: Read | `library_health` | What looks wrong in the libraries |
| Library health: Edit | `dismiss_finding` | **Changes:** sets a finding aside, or brings it back |
| Server: Read | `server` | The Jellyfin server, its disks, its jobs and its busiest moments |
| Security: Read | `security` | The security alerts, and where people watch from |
| Tasks: Read | `tasks` | FinStats' own jobs and how they went |
| Tasks: Edit | `run_task` | **Changes:** starts a job now |
| Backups: Edit | `make_backup` | **Changes:** makes a backup, and says nothing of what is in it |

**Network addresses: Read** adds IP addresses to the answers that have them, and needs no tool of its own. Nothing here reads a
backup, the settings, the audit log, the API keys or where your services are, whatever the key may do through the API, and no
key resolves a security alert: that is done in FinStats.

Most assistants ask you before they call a tool that changes something, and FinStats marks those tools as such. What a
tool does is in the audit log under the key's name, where the same change made with the API would be.

### What the figures are

The tools ask the same API as the pages, so the numbers are the ones you see: plays in the trash are out, plays shorter
than the minimum in Settings are not counted, and imported plays are. A period is a number of days back from now, as on
the pages. Times are in the server's time zone, time watched in hours.

An assistant can still get things wrong, above all sums it does itself. The pages are there to check it by.

## If it does not work

| It says | It means |
|---|---|
| `401` | No key, or one that was revoked, has run out or was mistyped. A browser's sign-in is not used here, not even in the same browser. |
| `403`, about the address | The key may only be used from other addresses. See *Behind a reverse proxy*. |
| `403`, from another site | The client sends an `Origin` that is not FinStats' own. A web page cannot use the server from a browser; a program or an app can. |
| `405` | The client looks for a stream with GET. Choose Streamable HTTP (or just "HTTP"), not SSE. |
| It got HTML, or "not JSON" | The address lacks `/mcp`, or a proxy's sign-in page answered instead of FinStats. |
| The tool you want is not there | The key lacks its permission. Change the key under **Settings → API and MCP**; most clients read the list again when they are restarted. |
| "Wait a minute" | A key may call 300 tools a minute. |

## For developers

`POST /mcp` speaks JSON-RPC in four versions of the protocol: `2026-07-28` (no handshake, no session: every request
names its version), and `2025-11-25`, `2025-06-18` and `2025-03-26` (after `initialize`). It offers tools, and no
prompts or resources. A message is at most 256 KB. What each tool takes and answers is in its own description, in
`tools/list`; the data behind them is the [HTTP API](api.md).
