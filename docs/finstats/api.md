# FinStats HTTP API

All endpoints live under `/api` and speak JSON. Authentication is a session
cookie (HttpOnly, SameSite=Lax) issued by `POST /api/auth/login`: `__Host-finstats_session`, `Secure`, when the page
signing in is on https, else `finstats_session`. A session begun on https is accepted only under its `__Host-` name, and
two cookies of the plain name are no session. **Or** an API key
sent as `Authorization: Bearer fs_…` (see *API keys*), which opens what it was given and nothing else: each endpoint's
permission is in *What each endpoint takes*. A request carrying both is judged on the header alone. An `Authorization` header of another scheme
(a proxy's own `Basic` sign-in) is left alone and the cookie is read.

## Conventions

- **Timestamps** are unix seconds (UTC). **Durations** are seconds.
- **Dates** in time series are `YYYY-MM-DD` in the server's local timezone (`TZ` env).
- **IDs** of people, titles, libraries and cast are Jellyfin's, 32 lowercase hex chars with no dashes, behind a number
  and a colon (2.5.0): `1:c41d77aa0f6e4a5b9d2c8e31f7a40b62`. Every answer gives them so. An id without the `1:` is
  accepted wherever one is asked for, in a path, a query (`user_id`, `library_id`, a comma list of them) and a body, and
  means the same thing, so a link or a script from before 2.5.0 keeps working. Treat an id as a word to hand back, not
  as something to take apart. Ids of other things are as they were: a play's number, a device's id, a picture's tag, a
  key's or a task's id.
- **Errors**: non-2xx status with `{"error": "human readable message"}`.
  The message is in the language `Accept-Language` asks for (see *Language* below).
  `401` = not logged in (also an API key that is revoked, malformed, run out or not begun), `403` = not allowed (also a
  key without the permission the endpoint takes, which the answer names, a key used from an address it may not be used
  from, and any key on a write that needs a signed-in browser, below),
  `404` = not there, **or not yours to see** (a library or title Jellyfin hides from the caller answers exactly as one
  that does not exist), `409` = wrong state (e.g. already configured), `428` = the setup code is missing or wrong,
  `429` = too soon (the sign-in limit of an address, and work started by hand: see *v2.3.1*; past the server's own limit a
  sign-in is a `401` like any other, which says nothing of whether the name exists).
- **Headers**: every answer carries a `Content-Security-Policy` (`img-src 'self' data:`), `Cross-Origin-Opener-Policy:
  same-origin` and a `Permissions-Policy`; every `/api` answer also `Cross-Origin-Resource-Policy: same-origin`, and
  `Cache-Control: no-store` unless it sets a `Cache-Control` of its own (pictures, the calendar, public cards).
- **A description a program can read**: `GET /api/openapi.json` (2.5.0, any key or a session) is this API as OpenAPI 3.1:
  every endpoint with its path and query parameters, the JSON body where it takes one, and in `x-finstats-permission` the
  permission an API key needs for it (a list when any one of several will do, `null` when it takes none or no key).
- **Connections**: a request's head must arrive within 15 seconds; after 15 seconds its body must have averaged 1 KB a
  second, or the connection is closed. A write the client does not read for 30 seconds closes it too. At most 512
  connections are served at once, at most 64 from one public address (an IPv6 /64) and 128 from one IPv6 /48; past that a
  new connection from it is closed at once. When all 512 are taken, the address holding the most gives up its oldest
  connection that is between requests (2.3.3). Explicitly trusted proxies, including those at public addresses, and addresses on this machine
  or a private network are exempt from the per-address cap.
- **Uploads** (imports, a restore): at most 4 GB (`400` past it). An upload cut off half way leaves nothing behind and
  frees its slot at once.
- **Common filters** (query string) on every `/api/stats/*`, `/api/activity`, `/api/users*`,
  `/api/libraries*`, `/api/items/*` endpoint:
  - `days`: integer window ending now. `0` or absent = all time.
  - `from`, `to` (2.5.0): the days from one to another, as `from=2026-10-01&to=2026-10-31`, in place of `days`. Whole days in
    the server's time zone, both included. `from` alone runs until today, `to` alone from the beginning; a day after today
    is today, and the two the other way round are the same span. Anything that is not a day is a `400`. `previous` is then
    the same number of days right before.
  - `user_id`: restrict to these users: one id, or several separated by commas
    (`user_id=a1b2,c3d4`). Absent or empty = everybody.
  - `library_id`: restrict to one library.
- **A filter that names several values** uses commas, and naming nothing means all of them,
  so `?type=` and no `type` at all are the same request. Values are de-duplicated and at most 50
  are read, so no caller can grow the SQL by repeating or padding them.
- **Language**: whatever the server answers in words (error messages, the Patch notes, the Recap's cards, a
  Jellyfin job's explanation, a task's result) is in the language `X-FinStats-Language` names exactly (the pages send
  their own), else the one the `finstats_lang` cookie names (what the browser fetches by itself, a picture or a download),
  else the first language of `Accept-Language` that FinStats speaks:
  a tag as written, else its language: `en-GB` (an `en` that names a country other than the US), `en-US` (`en`), `nb-NO` (`nb`, `no`), `nn-NO`, `da-DK`,
  `de-DE`, `es-ES`, `fi-FI`, `fr-FR`, `hi-IN`, `is-IS`, `it-IT`, `ja-JP`, `ko-KR`, `nl-NL`, `pl-PL`, `pt-BR` (any `pt`),
  `ru-RU`, `sv-SE`, `tr-TR`, `uk-UA`, `zh-CN` (`zh`, `zh-Hans`, `zh-SG`) and `zh-TW` (`zh-Hant`, `zh-HK`, `zh-MO`); weights
  are honoured, and anything else is `en-US`. A text a language does not have yet is said in `en-GB`; the Recap's
  cards are drawn in `en-GB` for Japanese, Korean, Chinese and Hindi, whose letters the card font lacks, and the public
  profile's cards always in `en-US` (2.3.1). Ids, kinds and states (`"kind": "Added"`, `"state": "watched"`) never change
  with the language. The pages send the language chosen in Settings → Appearance; the words they draw themselves come from
  `/assets/i18n/<tag>.json`, one catalogue per language.
- **Non-admin users** are always scoped to their own `user_id` server-side, whichever and however
  many the URL names: a user filter can narrow what somebody sees and never widen it. They also
  never see IP addresses, and get `403` on admin endpoints (marked 🔒).
- **The library follows Jellyfin** (2.3.1): libraries, titles, people, search, pictures, Recently added, the
  watchlist, Upcoming and the calendar hold only what Jellyfin lets the caller see. See *v2.3.1*.

## Bootstrap & auth

| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/api/status` | – | `{configured, version, server_name?}` plus how the collector is listening (public). While the database is updated: `{updating: true, failed, version}`, see *While the database is updated* |
| GET | `/api/update` | – | How far an update of the database is (public; only while one runs, else `404`) |
| POST | `/api/update/retry` | – | `202 {ok: true}`: try an update that stopped once more (public); `409` while it runs |
| POST | `/api/setup/test` | `{url, code}` | `{server_name, version, id, url}` (public, only while unconfigured) |
| POST | `/api/setup` | `{url, username, password, code}` | `{user}`; must be a Jellyfin admin. Creates a Jellyfin API key named `finstats`, stores config, logs in, kicks off first sync. Only while unconfigured. |
| POST | `/api/auth/login` | `{username, password}` | `{user}`; `401` bad credentials, `403` no access to FinStats, or Jellyfin keeps this person to the home network and the request is not from it, `429` too many attempts |
| GET | `/api/auth/quick-connect` | – | `{enabled}`: whether Jellyfin offers Quick Connect (public; see *v2.5*) |
| POST | `/api/auth/quick-connect` | – | `{id, code, expires_at}`: a code to approve in Jellyfin (public) |
| POST | `/api/auth/quick-connect/{id}` | – | `{state: "waiting"}`, or what `/api/auth/login` answers once the code is approved (public) |
| DELETE | `/api/auth/quick-connect/{id}` | – | `{ok: true}`: the code is given up (public) |
| POST | `/api/auth/logout` | – | `{ok: true}`; ends every session the request carries (the `__Host-` cookie and each plain one) |
| GET | `/api/auth/me` | – | `{user}` or `401` |

**Setup** (2.3.1): `code` is the one-time setup code FinStats writes to its log at start while it is not set up
(`XXXX-XXXX`; case, dashes and spaces do not matter). Without it, or with another, both setup routes answer `428` before
anything is tested or stored, and both count against the sign-in limit (`429`).

**Signing in** (2.3.1): once a users read has succeeded, a name Jellyfin does not have, has disabled or removed, or that
may not use FinStats is answered `401` like a wrong password, without asking Jellyfin and no sooner than Jellyfin would
have; `403` (no access) is then answered only before the first users read. A user Jellyfin made since the last users
read is such a name until the next one. Somebody whose Jellyfin policy has remote access off is `403` from an address
that is not the home network's, and their session or key is `401` from there on every request (the live channel closes).
Home is a private network or the household's looked-up public address; an address entered by hand in the home
addresses counts for plays, not for this. Behind a proxy that `FINSTATS_TRUST_PROXY` does not name, such a person is
refused whenever the proxy sends `X-Forwarded-For`, since FinStats cannot tell where they are. The limit is 10 attempts per address (an IPv6 /64 is one) and 50 per IPv6 /48 in five
minutes, and past 60 failures a minute on the whole server nothing more is put to Jellyfin until the minute is out: every attempt is
then the same `401` as a wrong password, whose message says to try again in a minute (2.4.0; only attempts put to
Jellyfin count, those waiting on its answer included). A limiter that
is full refuses a new address rather than forget an old one, and a sign-in that works does not clear the count. Behind
a reverse proxy the address is the last `X-Forwarded-For` entry that is not one of the proxies `FINSTATS_TRUST_PROXY`
names, and the header is believed only from those.

`user` = `{id, name, is_admin, has_image, welcomed, permissions, features, jellyfin_details, public_url}`; the sections below
say what each of the later keys holds.

## Live

`GET /api/now-playing` → `{sessions: [Session]}`

```jsonc
Session = {
  "key": "…",                 // stable while this play lasts
  "user_id": "…", "user_name": "…",
  "item_id": "…", "item_name": "…", "item_type": "Episode",
  "series_id": "…"|null, "series_name": "…"|null,
  "season_number": 1|null, "episode_number": 4|null,
  "image_item_id": "…",       // best item to ask /api/img for (series poster for episodes)
  "position_s": 512, "runtime_s": 1440,
  "is_paused": false,
  "started_at": 1790000000, "watched_s": 498,
  "client": "Jellyfin Web", "device_name": "Firefox", "app_version": "10.11.0",
  "remote_ip": "…"|null,      // null for non-admins
  "is_local": true|false|null, // from home (a private address, or this network's public one), as the play's row says;
                              // null without see_network, as the address is, or without an address
  "user_has_image": true,     // the person has a picture (/api/img/user), as when the play started
  "play_method": "DirectPlay" | "DirectStream" | "Transcode",
  "video": "HEVC 1080p HDR10"|null, "audio": "EAC3 5.1"|null, "subtitle": "eng (subrip)"|null,
  "container": "mkv"|null, "bitrate": 8500000|null,
  "transcode": null | {
    "video_codec": "h264", "audio_codec": "aac", "container": "ts",
    "is_video_direct": false, "is_audio_direct": false,
    "hw_accel": "nvenc"|"none"|null, "reasons": ["ContainerNotSupported"], "progress": 0.42|null   // "none": Jellyfin said software (2.3); null: it did not say
  }
}
```

## Stats

`GET /api/stats/overview`
```jsonc
{
  "totals":   {"plays": 0, "watch_s": 0, "active_users": 0, "distinct_items": 0},
  "previous": {"plays": 0, "watch_s": 0, "active_users": 0, "distinct_items": 0} | null, // same-length window before; null when days=0
  "daily": [ {"date": "2026-01-31", "plays": 3, "watch_s": 5400,
              "by_type": {"Movie": [1, 5000], "Episode": [2, 400], "Audio": [0,0], "Other": [0,0]}} ], // [plays, watch_s]; gap-free, oldest first
  "library": {"movies": 0, "series": 0, "episodes": 0, "tracks": 0, "size_bytes": 0, "users": 0}
}
```
When the window is longer than 120 days `daily` is bucketed per ISO week; each entry then
carries the Monday date and `"bucket": "week"` is set at top level (otherwise `"day"`).

`GET /api/stats/top?kind=<kind>&limit=10`: `kind` ∈ `movies | series | music | users | clients | devices | libraries`
```jsonc
{"rows": [ {"id": "…"|null, "name": "…", "sub": "2019"|null, "plays": 12, "watch_s": 3600,
            "users": 3,               // distinct users (absent for kind=users)
            "image_item_id": "…"|null, "last_played": 1790000000,
            "has_image": true, "has_backdrop": false,      // movies/series/music: a poster, a backdrop; users: a picture
            "item_exists": true} ]}                        // movies/series/music: false → no longer in the library, don't link
```
Sorted by `watch_s` desc unless `&sort=plays` (plays first) or `&sort=users` (distinct viewers, then plays, then name;
for `kind=users`, which has no viewers to count, the default order). Any other `sort` is the default order.

`GET /api/stats/heatmap` → `{"plays": [[24 ints] × 7], "watch_s": [[24 ints] × 7], "by_type": {…}}`: outer index 0 = Monday, inner = hour of day (server TZ).
`by_type` splits it by kind of media, `Movie`, `Episode`, `Audio` and `Other` (anything else), each
`{"weekday": [[plays, watch_s] × 7], "hour": [[plays, watch_s] × 24]}`; the kinds add up to the grid.

`GET /api/stats/playback`
```jsonc
{
  "methods":           [{"name": "DirectPlay", "plays": 0, "watch_s": 0}],
  "transcode_reasons": [Bucket], "hw_accel": [Bucket],
  "video_codecs": [Bucket], "audio_codecs": [Bucket], "resolutions": [Bucket],
  "video_ranges": [Bucket], "containers": [Bucket], "audio_channels": [Bucket],
  "clients": [Bucket], "subtitles": [Bucket],  // subtitle language, "None" when off
  "original_audio": [Bucket]                    // since 2.4.0: "original" and "another", in that order; see below
}
// Bucket = {"name": "hevc", "plays": 0, "watch_s": 0}; sorted by plays desc, max 12, tail folded into "Other"
```

`original_audio` splits the video plays by whether the selected audio track was in the language the title was made in
(for an episode, its show's). A play whose title or track names no language is in neither, a side without plays is left
out, and the list is empty when there is nothing to compare: Jellyfin names original languages from 12.0.

## Activity

`GET /api/activity?page=1&per_page=50&q=&method=&type=&item_id=&series_id=&source=&watched=&deleted=` (+ common filters)

`method`, `type` and `source` each take several comma-separated values: `type=Movie,Episode` is films
and episodes and no music. `type` also takes `Other`, which is anything that is not `Movie`,
`Episode` or `Audio`, so `type=Movie,Other` means either, and naming all four is no filter at all.
`source` is `live`, `jellystat`, `streamystats` or `tautulli`; anything else, an empty value included, is ignored,
so an unknown tracker means all of them. `sources` in the answer lists which of the four this caller's history actually came from,
in that order. They are scoped to whose plays they may see, and deliberately *not* narrowed by the window or
the other filters, so a filter built from it does not appear and disappear as the days change. The UI
offers the filter only when there is more than one to choose between.

`watched=1` keeps only the plays that went far enough to count as seen: `completion` of at least 0.8, the same rule a
profile's show progress and film list use, so a play without a runtime is never one. `total` counts the same plays.

`deleted=1` lists the trash instead (2.2.0): the plays a manager deleted in the last 30 days, scoped and filtered
exactly like the list itself (without `see_everyone`, one's own), newest deletion first, each row with `deleted_at` and
`purge_at` (when it goes for good). The normal answer carries `in_trash` (how many of the plays this list would show are
in the trash) for `manage` only; a play in the trash is out of every other answer (totals, charts, titles, people,
recap, public profiles) until it comes back.
```jsonc
{"total": 2918, "page": 1, "per_page": 50, "sources": ["live", "jellystat"], "in_trash": 0, "rows": [Play]}

Play = {
  "id": 123, "source": "live" | "jellystat" | "streamystats" | "tautulli", "active": false,
  "user_id": "…", "user_name": "…",
  "item_id": "…", "item_name": "…", "item_type": "Episode",
  "series_id": null, "series_name": null, "season_number": null, "episode_number": null,
  "image_item_id": "…", "item_exists": true,     // false → item no longer in library, don't link
  "started_at": 0, "ended_at": 0, "duration_s": 0, "paused_s": 0,
  "position_s": 0|null, "runtime_s": 0|null, "completion": 0.93|null,
  "client": "…", "device_name": "…", "app_version": "…", "remote_ip": "…"|null,
  "play_method": "…", "container": "mkv"|null,
  "video": "HEVC 1080p SDR"|null, "audio": "AAC 2.0 jpn"|null, "subtitle": "eng"|null
}
```

`GET /api/activity/{id}` → `Play` plus
`{"device_id", "bitrate", "video_codec", "width", "height", "video_range", "bit_depth", "audio_codec", "audio_channels", "audio_language", "subtitle_codec", "subtitle_language", "transcode": {…same as Session.transcode, plus "bitrate","width","height","audio_channels"} | null}`

🔒 `PUT /api/activity/{id}` `{"deleted": true | false}` → `{"ok": true, "id": 123, "deleted": true, "deleted_at": 0|null, "purge_at": 0|null}`
(`manage`). Moves a finished play into the trash, or back out of it; it is removed for good 30 days after it was
deleted (`purge_at`), with its timeline. Asking for the state it is already in changes nothing and answers it (a second
delete keeps the first `deleted_at`). `404` for no such play, a play still running, (to restore) one that is not in
the trash, or, without `see_everyone`, somebody else's play: whose plays may be moved is whose plays may be seen. Whoever watched with it is grouped again without it, and with it once it is back. `DELETE` answers `405`.

## Users

`GET /api/users` (non-admin: only self)
```jsonc
{"users": [ {"id","name","is_admin","is_disabled","removed","has_image",
             "last_login_at","last_activity_at","plays","watch_s","last_played_at",
             "last_item_name","last_item_id","last_item_exists","last_client","last_device",
             "last_ip"} ]}   // of their last play (all time, at least min_play_s long); last_ip is null without see_network; last_item_exists false → don't link
```

`GET /api/users/{id}`
```jsonc
{
  "user": {…as above},
  "totals": {"plays","watch_s","distinct_items","movies","episodes","tracks"},
  "daily": [...same as overview.daily],  "bucket": "day",
  "heatmap": {"plays": [[…]], "watch_s": [[…]]},
  "top_series": [TopRow], "top_movies": [TopRow],
  "clients": [Bucket], "methods": [Bucket],
  "devices": [{"device_id","device_name","client","app_version","plays","last_seen"}],
  "ips": [{"ip","plays","first_seen","last_seen","is_local"}]   // 🔒 admins only, else []
}
```

## Libraries & items

`GET /api/libraries`
```jsonc
{"libraries": [ {"id","name","collection_type","removed","item_count",
                 "movie_count","series_count","season_count","episode_count","artist_count","album_count","track_count",
                 "size_bytes","plays","watch_s","last_played_at",
                 "last_item_id","last_item_name","last_series_name"|null,"last_item_type","last_item_exists"} ]}  // what that last play was
```
Only the libraries Jellyfin opens to the caller are listed (a removed one by the caller's own plays, without
`see_everyone`), and `/api/libraries/{id}` of another is `404`. The counts are what the library holds now (removed items left out) and take no filter; `plays`, `watch_s`,
`last_played_at` and the `last_item_*` of that play follow the window and whose plays the caller may see. `artist_count` is the album artists its tracks
name: FinStats does not read Jellyfin's artist items.

`GET /api/libraries/{id}` → `{"library": {…}, "top": [TopRow], "recently_added": [ItemCard], "daily": [...], "bucket": "day"}`

`ItemCard = {"id","name","type","year","sub","image_item_id","date_created"}`

`GET /api/items/{id}`
```jsonc
{
  "item": {"id","name","type","year","overview":null,"genres":[…],"community_rating","official_rating",
           "runtime_s","premiere_date","date_created","library_id","library_name","removed",
           "series_id","series_name","season_number","episode_number",
           "container","size_bytes","bitrate","video":"HEVC 1080p"|null,"audio":null,"path":"…"|null /* 🔒 */,
           "has_image": true /* own primary image; an episode without one shows its series' poster */, "has_backdrop": true},
  "totals": {"plays","watch_s","users","last_played_at"},
  "watchers": [{"user_id","user_name","has_image","plays","watch_s","last_played_at"}],
  "seasons": [ {"id","name","season_number","episodes":[{"id","name","episode_number","runtime_s","plays","watch_s"}]} ], // Series only, else []
  "daily": [...], "bucket": "day"
}
```
Recent plays for an item come from `/api/activity?item_id=` (episode/movie) or `?series_id=`. A title Jellyfin hides
from the caller is `404`, as is a person's page (`/api/people/{id}`) for somebody in none of the caller's titles.

`GET /api/search?q=att&limit=12` → `{"items": [ItemCard], "users": [{"id","name"}], "people": [Person]}`: items limited to Movie/Series/MusicAlbum/Audio top-level hits.
`Person = {"id","name","has_image","is_actor","is_director","titles"}`: cast and crew of titles that are still in the library (at most 8; `titles` counts those
titles, and breaks ties: more first). Matched like titles, by name only. Open to everyone signed in; `users` needs `see_everyone`.
`items` and `people` hold only what Jellyfin lets the caller see. `q` is read up to 200 characters and 12 words.

## Images

- `GET /api/img/item/{id}?kind=primary|backdrop&w=300`: proxied + cached from Jellyfin. `404` when Jellyfin has none,
  when FinStats does not have that id (a title, a person, a library, or a play's item FinStats recorded itself; an
  imported play's once a library read has it), and when Jellyfin hides the title from the caller. A picture missing
  from the cache is fetched by one request while others wait, and one Jellyfin failed to give is not asked for again
  for 30 seconds.
- `GET /api/img/user/{id}?w=96`
- `GET /api/theme/item/{id}` (2.4.0): a show's or a film's theme song, the first of Jellyfin's `ThemeSongs` for it,
  as stored (never transcoded), with its own `Content-Type` and `Cache-Control: private, max-age=86400`. `404` when it
  has none, for an id FinStats does not hold or that is not one, and when Jellyfin hides the title from the caller; `502`
  when Jellyfin cannot give it, and `503` when too many are being sent at once. The recap's story plays it.

A picture FinStats knows the Jellyfin image tag of is cached under that tag and answered with `ETag` and
`Cache-Control: private, no-cache`: the browser asks again every time and gets `304` while the picture is the same.
A poster replaced in Jellyfin has a new tag, and so is fetched and sent again. The tags are read by the library read
and, in between, by the task `sync_changes` (Metadata changes, below).
A person's portrait is known by the tag the people read noted (`sync_changes`). Without a known tag a picture is cached
for a week instead: `private, max-age=604800`, no `ETag`.

Use as `<img loading="lazy">` with an `onerror` fallback.

## Admin 🔒

`GET /api/settings`
```jsonc
{"jellyfin_url" /* Jellyfin administrators only */,"server_name","server_version",
 "allow_user_login": false,        // let non-admin Jellyfin users sign in and see their own stats
 "active_interval_s": 1,           // session polling while something plays, 1..60 (replaced poll_interval_s in 0.10)
 "idle_interval_s": 5,             // …and while nothing does, 1..60
 "follow_jellyfin_scan": true,     // since 2.0.4 only the default of the library read's triggers (see Scheduling)
 "sync_interval_h": 6,             // …the same, when not following Jellyfin's scan
 "merge_window_s": 600,            // resume the same play if it restarts within this window
 "min_play_s": 0,                  // stats ignore plays shorter than this
 "public_url": ""}                 // where finstats answers from outside; only used to put a link in notifications (administrators only, like the access keys)
```
`PUT /api/settings`: partial object of the mutable keys above (not `jellyfin_url`/`server_*`) → full settings.
Who may change what (2.3.1): `allow_user_login`, `default_permissions`, `public_url`, `public_profiles` and
`jellyfin_public_url` only a Jellyfin administrator, and only with a session (`403` for a key); `backup_keep`,
`backup_every_d`, `merge_window_s` (at most 3600) and the `schedules` of `sync_users`, `sync_events` and `backup` only
an administrator; `home_addresses`, `travel_speed_kmh` and `travel_min_km` only with `see_network` and `see_everyone`.
A key a manager may not change may still be sent unchanged; changed, it is `403`. Switching `public_ip_lookup` on or
changing `group_window_s` is work started by hand: a manager does it at most once a minute (`429`).

`GET /api/tasks`
```jsonc
{"tasks": [ {"id": "sync_users" | "sync_libraries" | "sync_events" | "sync_server" | "sync_userdata" | "sync_changes"
                   | "sync_upcoming" | "sync_requests" | "sync_grabs" | "backup" | "restore" | "geoip" | "people_images"
                   | "import" | "import_streamystats" | "import_tautulli",
             "state": "idle" | "running" | "ok" | "error",
             "message": "Fetching items 4,500 / 13,900", "progress": 0.32|null,
             "started_at","finished_at","error": null} ],
 "collector": {"connected": true, "last_poll_at": 0, "active_sessions": 1, "error": null},
 "db": {"size_bytes","plays","items","oldest_play_at"}}
```
`POST /api/tasks/{id}/run` (not for the three imports or `restore`: `404`) → `202 {ok:true}`; `409` if already running;
`429` when a manager ran the same job less than a minute ago (administrators are not held to it). A manager's `backup`
is kept apart from the scheduled ones and never pushes one out. Without `see_everyone`, `db.plays`, `db.oldest_play_at`
and `collector.active_sessions` count the caller's own.

### Scheduling (2.0.4)

Every job that runs by itself carries triggers, the way Jellyfin's scheduled tasks do. `GET /api/tasks` answers
`"time_zone": "Europe/London"` (the zone times of day are in: FinStats' `TZ`) and, on every task:

```jsonc
{"schedulable": true,              // false for the three imports and restore (each needs a file), and for people_images
 "runnable": true,                 // POST /api/tasks/{id}/run starts it
 "triggers": [{"type": "after_scan"}, {"type": "interval", "every_s": 604800}],
 "custom": false,                  // false: these are the defaults, from the settings before 2.0.4
 "next_at": 0 | null,              // the soonest trigger that can be known in advance
 "can": {"after_scan": true, "limit": true}}
```

A trigger is one of `{"type": "daily", "at_min": 180}` (minute of the day, 0..1439), `{"type": "weekly", "day": 0, "at_min": 180}`
(day 0 = Sunday .. 6), `{"type": "interval", "every_s": 3600}` (300 .. 30 days, counted from the end of the last run),
`{"type": "startup"}` and `{"type": "after_scan"}` (when Jellyfin's *Scan Media Library* has finished since the job last started;
only `sync_libraries`, `sync_userdata`, `sync_changes`). Any of them may carry `"limit_s"` (60 .. 7 days): a run that takes longer is
stopped and fails with that reason (not for `backup` or `geoip`, which cannot be stopped half way). At most 16 per job, no duplicates.

| | |
|---|---|
| `PUT /api/tasks/{id}/triggers` | `{"triggers": [...]}` → the task as above. An empty list: only by hand. `400` for a trigger the job cannot take, `404` for an unknown job. `manage`; `sync_users`, `sync_events` and `backup` only a Jellyfin administrator, with a session (`403` otherwise, a key included). Audited as `task_schedule_changed`. |
| `DELETE /api/tasks/{id}/triggers` | Back to the job's defaults. The same rules as `PUT`. |

The triggers live in the settings as `"schedules": {"backup": [...]}` and `PUT /api/settings` checks them by the same rules.
A job without an entry runs on its defaults, which is what `follow_jellyfin_scan`, `sync_interval_h`, `backup_every_d` and
`geoip_download` say; those settings are no longer shown, and decide nothing else. Defaults: users, server log, server
details, Sonarr/Radarr calendars and history every 15 minutes, Seerr requests every 5, metadata changes every hour, the library
read and watched flags after Jellyfin's scan plus every 7 days (or every `sync_interval_h` hours when not following it), backups
every `backup_every_d` days, the GeoIP download daily (it fetches only when a newer month is out) when `geoip_download` was on.
A library read due while Jellyfin is scanning waits for the scan to end. When each job last finished is kept (`task_runs`), so a
start does not run everything again.

**Metadata changes** (`sync_changes`, 2.0.4): per library,
`GET /Items?ParentId=…&MinDateLastSaved=…` with the library read's own fields plus `People`, from the last look (else the last
library read) minus ten minutes. Each title is stored as the library read stores it (names, overviews, genres, ratings, file
details, image tags), and the cast and crew of films and shows are replaced. It never marks anything removed: only a whole
library read may. Then the people: `GET /Items?IncludeItemTypes=Person&Recursive=true&MinDateLastSaved=…` (ids and portrait tags,
1,000 a page, since after a scan Jellyfin has re-saved thousands), because replacing a portrait re-saves the person and none of the
titles they are in; the first look after upgrading reads every person once (settings key `portraits_read` marks it done).
A portrait's tag is kept on every `item_people` row of that person (migration 29), so `/api/img/item/{person id}`
is cached under it like a poster. The UI asks for pictures with `v=3` (`v=2`, an earlier step of 2.0.4, still let a portrait be kept for a week).

`POST /api/import/jellystat`: the **raw request body** is the `.jsonl` (or legacy `.json`) backup
(`Content-Type: application/octet-stream`; can be hundreds of MB, so use XHR for upload progress).
Returns `202 {ok:true}` once the upload is stored; parsing continues as task `import`
(poll `/api/tasks`). On finish the task `message` summarises, and `result` holds
`{"plays_imported","plays_skipped","users","libraries","items","seasons","episodes","item_info"}`.

`POST /api/import/streamystats`: the same, for a Streamystats backup (its **Settings → Backup &
Import → Download Backup**, one `.json` document). Task `import_streamystats`; `result` holds
`{"sessions_read","plays_imported","plays_skipped","marked_watched","users","unreadable_rows"}`,
where `marked_watched` counts rows that were never a play: Jellyfin reported the item watched and
Streamystats wrote a row as long as the whole runtime for a viewing nobody saw. Those are never
imported. A Streamystats export carries no libraries, items or users of its own.

Both need `manage` **and** `see_everyone` (2.3.1; `403` otherwise): an import writes other people's plays. A Jellystat
line, and one row of either file, is read no further than 8 MB; a play dated before 1990 or after tomorrow, or ending
before it starts, is skipped.

**Tautulli** (Plex's history) imports in two steps, because its people are not Jellyfin's: nobody is
guessed, the owner wires each Plex user to a Jellyfin user. All four need `manage` and `see_everyone`.

`POST /api/import/tautulli`: the **raw request body** is the backup (Tautulli's `.db`, or the `.zip`
holding it). Nothing is imported: the file waits for its wires (one at a time; a new upload replaces
it) and the answer is the board:

```jsonc
{"board": {
  "plex_users": [{"id": 101, "name": "Robin", "plays": 12, "first_at": 0 | null, "last_at": 0 | null}],
  // plays: viewings that would come in (films and episodes); a user with none is still listed
  "jellyfin_users": [{"id": "…", "name": "alice", "has_image": true}]
}}
```

Never a Plex token or e-mail address: the backup holds both, and they are never read. `400` for an
empty file or one that is not a Tautulli database, including one with anything but plain tables (a view, a virtual
table, a generated or hidden column) or ids that repeat; `409` while an import or a restore runs, or while another
Tautulli upload is arriving. A zip is unpacked no further than the size it claims.

`GET /api/import/tautulli` → `{"board": … | null, "misplaced": 0}`: the board of a backup still waiting for its wires, and how
many of the last import's plays somebody else has too, from an import where that Plex user was wired to another person.
`POST /api/import/tautulli/misplaced` `{"trash": true|false}` → `{"ok": true, "moved": 3}`: those copies into the trash, or left
as they are. Not asked about again until the next import finds some.
`DELETE /api/import/tautulli` → `{ok:true}`: put it away, removing the file.

`POST /api/import/tautulli/run` with `{"wires": [{"plex_user_id": 101, "jellyfin_user_id": "…"}]}` →
`202 {ok:true}`, then task `import_tautulli`, whose `result` holds
`{"plays_imported","plays_skipped","plays_extended","misplaced","unreadable_rows","not_wired","other_media","users_wired"}`.
`plays_extended`: viewings already here that were continued since, given the time since. `not_wired`: viewings
of Plex users without a wire, which stay behind; `other_media`: music, clips, photos and Live TV,
which are not imported. A Plex user may have one wire; several may go into one Jellyfin user. `400`
for no wire, a Plex user wired twice, or either end naming somebody who is not there; `409` when no
backup is waiting. The file is removed when the import ends, whatever its outcome, and also at
start-up and after six hours of waiting.

**Titles the library does not have under that name.** All three need `manage` and `see_everyone`.

`GET /api/library/missing` → every film, video and episode plays point at that the library lacks (usually from an
import, whose server named things differently): films by name first, then episodes by show, season and number:

```jsonc
{"missing": [{"id": "plex:5", "item_type": "Movie" | "Video" | "Episode", "name": "Star Wars: Episode V - The Empire Strikes Back (1980)",
              "series_name": null, "season": null, "episode": null, "plays": 2, "last_at": 0,
              "sources": ["tautulli"],      // where its plays came from, in the order Activity's tracker filter lists them
              "suggestions": [ /* up to 3 candidates, likeliest first; see below */ ]}]}
```

`GET /api/library/missing/{id}/candidates?q=` → `{"candidates": [{"id", "item_type", "name", "year", "series_name", "season",
"episode"}]}`, at most 8: without `q`, worked out from its names (fuzzy, either way round, by Jellyfin's original title
too, and for an episode by its own name wherever a guide moved it); with `q`, every film and episode matching what was
typed. `404` when nothing is missing under that id.

`POST /api/library/locate` with `{"from": "plex:5", "to": "<item id>"}` → `{"moved": 2}`: the plays of `from` become plays
of `to`, named, typed and placed as the library has it (a film may be located as a show's special, and the other way
round), under the same rule for a play the history already has as re-linking. The choice is kept, so plays arriving under
`from` again (a re-import) are attached by it. `404` when `from` is not missing or `to` is not in the library, `400`
when `to` is a whole show or season. Recorded in the audit log as `title_located`.

**One import runs at a time**, any kind: they write to the same tables, so whichever is not running
answers `409` while another is.

Re-importing the same backup is safe: a play is recognised by the tracker's own id for it and,
failing that, by the same person watching the same item with either end of the play within
`merge_window_s` of one already here. That second rule is what lets a Jellystat export and a
Streamystats export of the same evenings both be imported without counting anything twice.

`GET /api/events?page=1&per_page=50&q=&type=` → Jellyfin server activity log (`see_server`; somebody else's rows
also need `see_everyone`, and an address in them `see_network`)
```jsonc
{"total", "page", "per_page",
 "rows": [{"id","date","name","overview","type","severity","user_id","user_name","item_id"}]}
```

## Light status (any signed-in user)

`GET /api/summary` → `{"active_sessions": 1, "plays_total": 2918, "last_sync_at": 0, "collector_ok": true, "version": "0.1.0"}`. Cheap; poll for the status bar.

---

# v0.2 additions

## Richer plays

The collector now keeps a timeline per live play and counts interruptions.

- `Play` rows (list + detail) gain `"pause_count": 0`, `"seek_count": 0`, and (admins only, else `null`)
  `"is_local": true|false|null` (LAN / remote, derived from the IP).
- `GET /api/activity/{id}` additionally returns `"start_position_s": 0|null` (where playback resumed from) and
  ```jsonc
  "events": [ {"at": 1790000000, "kind": "start"|"pause"|"resume"|"seek"|"audio"|"subtitle"|"transcode"|"stop",
               "position_s": 512|null,
               "detail": null | "12:40 → 31:05" | "EAC3 5.1 eng" | "Off" | "Transcode: ContainerNotSupported"} ]
  ```
  Oldest first. Empty for imported plays: a tracker stores one row per play and nothing of what happened during it.

## `GET /api/stats/insights?parts=` (common filters)

`parts` names what a page wants, comma-separated (`parts=concurrency`): only those keys are answered, and only the passes
that work them out run, so a page that draws the peak alone does not wait for the rest. Unknown names are ignored; none
known, or no `parts`, is every key below.

```jsonc
{
  "concurrency": {"peak": 4, "peak_at": 1790000000|null,
                  "peak_transcodes": 2, "peak_direct_streams": 1, "peak_direct_plays": 3,   // the most of each at once, each its own maximum
                  "series": [{"date": "2026-01-31", "peak": 3,                              // gap-free, same bucketing as overview.daily
                              "by": {"Transcode": 1, "DirectStream": 0, "DirectPlay": 2}}],   // the most of each at once in the bucket
                  "bucket": "day"|"week"},
  "network": [Bucket],            // names "Local" / "Remote" / "Unknown"; [] for non-admins
  "data_bytes": 1234567890,       // estimated bytes sent to clients (stream bitrate × time watched)
  "genres": [Bucket],             // by watch time; episodes count towards their series' genres; max 12 + "Other"
  "client_methods": [ {"client": "Jellyfin Web", "direct_play": 10, "direct_stream": 2, "transcode": 30, "watch_s": 0} ], // plays; sorted by total desc, max 12
  "completion": [ {"name": "Under 10%", "plays": 0}, {"name": "10–50%", ...}, {"name": "50–90%", ...}, {"name": "Finished (90%+)", ...} ], // movies + episodes; fixed order
  "behaviour": {"plays_measured": 120, "avg_pauses": 1.4, "avg_seeks": 0.8, "resumed_share": 0.31}, // live plays only; plays_measured = 0 → hide
  "failed_logins": [ {"date": 0, "overview": "…", "user_name": null} ]   // 🔒 newest 10 in window; [] for non-admins
}
```

## `GET /api/stats/spans?user_id=|library_id=`: a profile's four figures

One person's or one library's plays and time today, over the last 7 and 30 days and ever, counted as `days=` counts them
everywhere, in one pass, with whose or which they are: the person's row as `/api/users` gives it, or the library's as
`/api/libraries` does. Without `see_everyone` a `user_id` is the caller's own, as everywhere.

```jsonc
{"user": {UserRow}|null, "library": {LibraryRow}|null,
 "spans": [{"days": 1, "plays": 2, "watch_s": 5400}, {"days": 7, …}, {"days": 30, …}, {"days": 0, …}]}   // 0 = all time
```

## `GET /api/stats/split?group=&by=&sort=&limit=` (common filters): plays by one thing, split by another

What Simple mode's Graphs draw. `group` is required (anything else is a 400): `client`, `user`, `source_resolution` (the
file's), `stream_resolution` (what a video transcode sent, else the file's) are ranked rows; `day` and `month` are a
gap-free series. `by` is `type` (the default: kinds of media) or `method` (how it played). Ranked rows are by plays, or by
time watched with `sort=watch`; `limit` is 1 to 50 (default 10). Without `see_everyone` every row is the caller's own plays.

```jsonc
{
  "keys": ["Movie", "Episode", "Audio", "Other"],   // by=method: ["DirectPlay", "DirectStream", "Transcode"]
  "bucket": null,                                   // "day"|"week" for group=day (overview.daily's rule), "month" for group=month
  "rows": [
    {"id": "…"|null,                                // the person's id for group=user, else null
     "name": "Jellyfin Web",                        // group=day|month: "date": "2026-01-31" | "2026-01" instead of id and name
     "plays": 3, "watch_s": 1100,
     "by": {"Movie": [1, 600], "Episode": [1, 300], "Audio": [1, 200], "Other": [0, 0]}}   // [plays, watch_s] per key
  ]
}
```

A play that never said how it played counts in its row and in no part of `by=method`. Plays without a resolution
(music) are in no resolution row.

## `GET /api/library/insights?library_id=`: what the library is made of (no time window)

`library_id` names one library or several (`a,b`); without it the answer covers every library. An id no library has
counts nothing.

```jsonc
{
  "totals": {"files": 0, "size_bytes": 0, "runtime_s": 0, "movies": 0, "series": 0, "episodes": 0, "tracks": 0},
  "resolutions": [LibBucket], "video_codecs": [LibBucket], "video_ranges": [LibBucket],
  "containers": [LibBucket], "audio_codecs": [LibBucket],
  "genres": [LibBucket],          // movies + series, size_bytes omitted (0)
  "decades": [LibBucket],         // name "1990s", oldest first
  "added": [ {"month": "2026-01", "count": 12} ],   // last 24 months, gap-free, oldest first
  "largest": [LibItem],           // 15 biggest movies / series (series = sum of episodes)
  "unwatched": {"count": 0, "size_bytes": 0, "items": [LibItem]}   // never played by anyone, per finstats history AND Jellyfin's own played flags; 25 biggest
}
// LibBucket = {"name", "count", "size_bytes"};   sorted by count desc (decades/added excepted), max 12 + "Other"
// LibItem   = {"id","name","type","year","size_bytes","date_created","image_item_id"}
```

## `GET /api/libraries/{id}/titles?type=&q=&sort=&dir=&page=`: everything in a library

Every film, show, album, music video, video, book or audiobook in one library, sixty a page, not only what arrived
lately. Episodes, seasons and tracks belong to one of these and are not titles of their own here. The library is the
same for everyone, so this is open to anyone signed in and says nothing about plays.

```jsonc
{ "total": 1246, "page": 1, "page_size": 60,
  "types": [ {"type": "Movie", "count": 1240}, {"type": "Video", "count": 6} ],   // what the library holds, whatever the filter
  "items": [ {"id", "name", "type", "year", "date_created", "has_image", "image_item_id", "runtime_s", "album_artist",
              "size_bytes",          // a show's is its episodes' files
              "episodes"} ] }        // a show's episodes that are files, specials left out; null for anything else
```

`type` narrows to one kind, `q` keeps the titles whose name has every word typed. `sort` is `name` (default, case
ignored), `year`, `added` or `size`; anything else is by name.

## `GET /api/people?kind=&q=&sort=&dir=&page=`: everybody in the libraries

Since 2.4.0: every actor and director credited on a title the library still holds and the caller may see (library
access, as everywhere), once each, sixty a page. Open to anyone signed in; nothing about plays.

```jsonc
{ "total": 4210, "page": 1, "page_size": 60,
  "kinds": [ {"kind": "Actor", "count": 4002}, {"kind": "Director", "count": 388} ],   // whatever the filter
  "items": [ {"id", "name", "has_image", "titles",      // titles: the visible ones they are credited on
              "is_actor", "is_director"} ] }
```

`kind` is `Actor` or `Director` (somebody with that credit, counted on all their titles), `q` keeps the people whose
name has every word typed. `sort` is `name` (default, case ignored) or `titles` (`dir=desc` for the most first); anything
else is by name.

## `GET /api/server` 🔒: the Jellyfin server itself

```jsonc
{
  "fetched_at": 0|null,           // null → not fetched yet (run task sync_server)
  "info": {"server_name","version","operating_system","architecture","has_update_available","has_pending_restart",
           "transcoding_temp_path","cache_path","program_data_path","log_path","encoder_location"} | null,
  "storage": [ {"label": "Shows" | "Program data" | "Cache" | "Transcodes" | …, "path", "free_bytes", "used_bytes", "kind": "library"|"system", "device": "sda1"|null} ], // [] on servers older than 10.11
  "plugins": [ {"name","version","status","description"} ],
  "scheduled_tasks": [ {"name","key": "RefreshLibrary"|null,"category","state","last_result": "Completed"|"Failed"|…|null,"last_run_at": 0|null,"last_duration_s": 0|null,"interval_s": 3600|null} ],  // interval_s: its shortest interval trigger (2.3)
  "devices": [ {"device_id","name","app","app_version","last_user_id","last_user_name","last_seen"} ]   // newest first
}
```
New task ids in `/api/tasks`: `sync_server` (server info, plugins, tasks, devices) and `sync_userdata` (per-user played / favourite flags). Both runnable via `POST /api/tasks/{id}/run`.

## Small additions to existing responses

- `GET /api/users/{id}` gains `"genres": [Bucket]` and `"jellyfin": {"played_movies": 0, "played_episodes": 0, "favorites": 0} | null` (Jellyfin's own flags; covers history from before FinStats).
- `GET /api/items/{id}` → `item` gains `"studios": ["…"]`, `"external": [{"label": "IMDb", "url": "https://…"}]`, `"bit_depth"`, `"framerate"`; top level gains
  `"played_by": [{"user_id","user_name","last_played_at": 0|null,"is_favorite": false}]` (Jellyfin's played flags, a favourite alone left out; admins see everyone, others only themselves).

---

# v0.3: Recap (the year in review)

`GET /api/recap?year=2026`: a recap is personal; everyone, administrators included, only ever gets their **own**.
`year` is a calendar year (server TZ) or `last12` (the last 12 full months plus the current one).
Default: the year whose recap is "ready": the current year during December, otherwise the previous year
(2026 becomes the default in December 2026 and stays it until December 2027). If that year has no plays
(a new install), the newest year that has.

```jsonc
{
  "years": [2026, 2025],                 // years that have plays in this scope, newest first
  "year": 2026 | "last12", "from": 1790000000, "to": 1790000000,   // [from, to)
  "in_progress": true,                 // (2.5.0) this calendar year, which is not over yet; never for last12
  "scope": {"user_id": "…", "user_name": "…", "server_name": "…"},          // always the signed-in user
  "empty": false,                        // true → nothing was played in this period; all lists empty

  "totals": {"plays", "watch_s", "distinct_items", "movies", "episodes", "tracks",   // plays per type
             "series_count", "active_days"},
  "rank": {"position": 2, "of": 8, "share": 0.31} | null,  // by watch time among users that played anything (no names); null without see_everyone

  "top_series": [RecapTitle],  "top_movies": [RecapTitle],  "top_tracks": [RecapTitle],   // up to 5 each, by watch time
  "top_genres": [Bucket],                // up to 6, by watch time, no "Other"
  // RecapTitle = {"id","name","sub","image_item_id","plays","watch_s","episodes": 12 /* distinct episodes, series only, else null */, "item_exists": true}

  "months": [ {"month": "2026-01", "watch_s", "plays",
               "top": {"id","name","image_item_id","watch_s"} | null} ],   // every month of the period, oldest first; top = most watched series-or-movie
  "hours": [24 × watch_s], "weekdays": [7 × watch_s /* 0 = Monday */],

  "persona": {"key": "night_owl" | "early_bird" | "weekend_warrior" | "binge_watcher" | "movie_buff" | "music_lover" | "creature_of_habit",
              "title": "Night owl", "line": "43% of the watching happened after 22:00"},

  "records": {                           // any entry may be null
    "biggest_day":    {"date": "2026-03-14", "watch_s", "plays"},
    "biggest_binge":  {"date", "series_id", "series_name", "image_item_id", "episodes", "watch_s"},
    "longest_streak": {"days": 9, "from": "2026-02-01", "to": "2026-02-09"},
    "longest_play":   {"item_id", "name", "image_item_id", "duration_s", "date"},
    "most_rewatched": {"id", "name", "type", "image_item_id", "plays"},      // a movie or episode one person played on ≥ 2 different days
    "first_play":     {"item_id", "name", "image_item_id", "at": 1790000000},
    "oldest_title":   {"id", "name", "year": 1957, "image_item_id"}
  },

  "discovery": {"new_series": 14,                                 // shows whose first ever play falls in the period
                "one_and_done": [{"id","name","image_item_id"}],  // up to 5 shows with exactly one episode started, ever
                "finished_movies": 31, "finished_episodes": 402}, // ≥ 90% complete

  "clients": [Bucket]                    // top 3
}
```

---

# v0.4: Patch notes

`GET /api/changelog` (any signed-in user): `CHANGELOG.md`, compiled into the binary and parsed, or (2.3.0) its
translation into the language `Accept-Language` asks for (`changelog/<tag>.md`, the same releases and groups; `kind` stays English).

Since 2.5.0 an answer tells a few releases in full, not all of them, and lists every one in a line. Before, it told every
release every time, which had grown to 150 KB.

| Query | |
|---|---|
| `from` | The release the answer begins at, as `versions` writes it (`2.3.0`). Left out: the newest. A version there is no release of gives `"releases": []`. |
| `limit` | How many releases it tells in full, from that one going back in time: 1 to 50, **2** when left out. |

So `GET /api/changelog` is the two newest releases, `?limit=1` the newest alone, `?from=2.3.0&limit=1` the notes of 2.3.0,
and the whole of it is read 50 at a time, each request beginning at the version after the last one told (the next line
of `versions`).

```jsonc
{
  "current": "2.5.0",                       // the running version
  "versions": [                             // 2.5.0: every release there is, newest first, in every answer
    {"version": "2.5.0", "date": "2026-12-14" | null, "started": "2026-12-05" | null, "summary": "A title." | null,
     "notes": 38}                           // how many notes it has, over all its groups
  ],
  "releases": [                             // newest first: those asked for, in full
    {"version": "0.4.0", "date": "2026-09-19" | null, "summary": "One paragraph." | null,
     "started": "2026-09-17" | null,        // the first day, for a release made over several; `date` is the day it was released
     "groups": [ {"kind": "Added" | "Changed" | "Security" | "Performance" | "Stability" | "Fixed" | "Removed", "items": ["One change. May contain **bold** and `code`."]} ]}
  ]
}
```

The Patch notes page draws its list of versions from `versions` and asks for the notes about forty at a time (it counts
`notes` to say how many releases that is), as the reader nears them or picks a version.

---

# v0.5: Permissions

`user` (from `/api/auth/login`, `/api/auth/me`, `/api/setup`) gains
`"permissions": {"see_everyone": false, "see_network": false, "see_server": false, "see_downloads": false, "notify": false,
"manage": false}`, all `true` for Jellyfin administrators. They are evaluated on every request, so a change applies at once.

What each one gates, server-side:

| Permission | Effect |
|---|---|
| *(none)* | Every list and statistic is pinned to the caller's own `user_id` (a `user_id` filter is ignored); `/api/users` returns only them; `/api/users/{other}` → `403`. |
| `see_everyone` | `user_id` filters are honoured, `/api/users` and `/api/users/{id}` for anyone, all sessions in `/api/now-playing`, users in `/api/search`, everyone in `watchers` / `played_by`, the lists in `/api/stats/files`, `rank` in `/api/recap`, the minute of Capacity's busiest moments, somebody else's rows in `/api/events` and `failed_logins`, a device's last user on the Server page, imports and Unlinked media (with `manage`). |
| `see_network` | `remote_ip`, `device_id`, `is_local` in plays and sessions; `ips` on user pages; `network` in insights; IP search in `/api/activity?q=`. Otherwise `null` / `[]`. |
| `see_server` | `/api/server`, `/api/events`, `failed_logins` in insights, `item.path`. Otherwise `403` / `[]` / `null`. |
| `see_downloads` | `/api/downloads*`; otherwise `403`. See *Downloads*. |
| `notify` | `/api/notifications*`: destinations of one's own. See *v1.6*. |
| `manage` | `/api/settings`, `/api/tasks*`, `/api/import/*` and `/api/library/missing*` (both with `see_everyone`), `PUT /api/activity/{id}`, `in_trash` in `/api/activity`. Otherwise `403` / `null`. |
| *Jellyfin administrator* | Not a permission but the account flag: `/api/audit`, everyone's keys in `/api/keys` (and revoking them), `/api/permissions*`, backups, connections. |

`/api/recap` is never widened: it is always the caller's own. `PUT /api/settings` rejects `allow_user_login` and
`default_permissions` with `403` unless the caller is a Jellyfin administrator.

## Managing permissions: Jellyfin administrators only (🔒 `403` for everyone else, including `manage`)

`GET /api/permissions`
```jsonc
{"available": [{"key": "sign_in" | "see_everyone" | "see_network" | "see_server" | "see_downloads" | "notify" | "manage", "label": "…", "description": "…"}],
 "defaults": ["sign_in"],                  // what every non-admin has; "sign_in" here = sign-in is open to everyone
 "users": [{"id","name","is_admin","is_disabled","has_image","permissions": ["see_everyone"]}]}   // own grants only, defaults not included
```
Both writes need a session: a key is refused `403` (2.3.1), since a grant outlives the key that made it.

`PUT /api/permissions/defaults` `{"permissions": [...]}` → `{"defaults": [...]}`
`PUT /api/permissions/users/{id}` `{"permissions": [...]}` → `{"permissions": [...]}`; `400` for an unknown key or an
administrator (they already have everything), `404` for an unknown user. Effective = defaults ∪ own grants.

---

# v0.6: Profiles, show progress, manual marks, streaks

`GET /api/users/{id}/shows`: own id, or anyone's with `see_everyone` (`403` otherwise). All time; no filters.
```jsonc
{
  "editable": true,                       // true only on your own profile
  "streaks": {"longest": {"days": 29, "from": "2026-04-17", "to": "2026-05-15"} | null,
              "current": {"days": 3, "since": "2026-09-17" | null, "includes_today": true},   // still alive if it reached yesterday
              "active_days": 189},
  "shows": [ {"id", "name", "year", "removed", "image_item_id", "last_played_at": 0|null,
              "total": 26, "seen": 25, "started": 0,
              "seasons": [ {"season_number": 1, "total": 12, "seen": 12,
                            "episodes": [ {"id", "episode_number": 1|null, "name",
                                           "state": "seen" | "started" | "none",
                                           "source": "played" | "jellyfin" | "manual" | null} ]} ]} ]
}
```
Only episodes that exist as files count: Jellyfin's virtual items (missing or unaired episodes) and specials
(season 0) are left out, so an announced season does not drag a finished show below 100%. For a series that has
left the library its removed episodes are used instead. An episode is `seen` when a recorded play reached 80%
(`played`), Jellyfin has it marked as played (`jellyfin`), or the user marked it (`manual`), in that order of
precedence; `started` = played, but not that far. Shows with nothing seen or started are omitted.
The same `streaks` object is also part of `GET /api/users/{id}`.

`POST /api/me/seen` `{"item_ids": ["…"], "seen": true|false}` → `{"changed": 12}`: marks episodes as seen (those the caller may
see, or of a show already on their profile) for the
caller only (1–5000 ids; non-episodes are ignored). Marks live in FinStats alone: nothing is written to Jellyfin,
and `seen: false` only removes manual marks, never a recorded play.

`Play` rows were already carrying `position_s` and `runtime_s`; the Activity table now shows them as the stop position.

---

# v0.6.1: Recap for administrators

`GET /api/recap?year=&user_id=`: `user_id` is honoured for **Jellyfin administrators** only and selects one other
user's recap (`scope` then names them). Everyone else always gets their own, whatever permissions they hold
(`see_everyone` included); the parameter is ignored rather than refused. The whole server's year came in 2.0 (`scope=server`, below).

---

# v0.7: Group watching

Plays of one item by at least two different users that start within `group_window_s` (setting, default 60, 5–600) of
each other and overlap for at least two minutes share a `group_id`. Jellyfin's sessions do not expose SyncPlay groups,
so this is inferred; it is recomputed for an item whenever one of its plays ends, after an import, at start-up, and for
the whole history when the setting changes.

- `Play` rows gain `"group_id": 123|null` and `"group_size": 3|null` (distinct people).
- `GET /api/activity/{id}` gains `"watched_with": [{"user_id","user_name"}]`: the other people in the group.

`GET /api/stats/groups` (common filters; without `see_everyone` only groups the caller was part of; with a `user_id`
filter only that person's groups)
```jsonc
{
  "totals": {"sessions": 150, "together_s": 0, "person_s": 0, "people": 3},
  // together_s: per session, how long at least two people were watching (the second-longest stay), summed.
  // person_s: everyone's watch time in those sessions, summed.
  "companions": [ {"members": [{"user_id","user_name","has_image"}], "sessions", "together_s", "last_at"} ],  // by exact set of people, top 8
  "titles":     [ {"id","name","image_item_id","sessions","together_s"} ],                                   // series or movie, top 8
  "recent":     [ {"item_id","item_name","item_type","series_id","series_name","season_number","episode_number","image_item_id",
                   "started_at","together_s","members": [{"user_id","user_name","has_image","duration_s"}]} ]   // newest 10
}
```
`GET/PUT /api/settings` gains `"group_window_s": 60`.

`Session` (from `GET /api/now-playing`) gains `"group": {"size": 2, "with": [{"user_id","user_name"}]}` when other
people are playing the same title right now, having started within `group_window_s` or being within
`max(group_window_s, 30)` seconds of the same position; absent otherwise. It is computed before the list is narrowed
to the caller, so someone without `see_everyone` still sees who they are watching with. `size` counts everybody
(the stream's own person included); `with` names at most six of the others, so a crowd on one title
costs a few names per stream instead of the whole crowd. Without `see_everyone` (2.3.1) the group is only the people
who started with the caller, and there is none while the caller has the title playing more than once: a position
anybody may seek to proves nothing.

Since 2.3.1 a play joins a group only with plays that started within `group_window_s` of its own start, pair by pair
(or ended together at nearly the same place), and somebody with more than one play overlapping a group is left out of
it, so a title kept playing back to back groups nobody. Without `see_everyone`, `GET /api/stats/groups` and
`watched_with` hold only the people whose play ran beside the caller's. A new rule regroups the history once, at the
next start.

---

# v0.7.5: Forgiving search

`GET /api/search?q=` matches word by word instead of by exact phrase: every word of `q` has to be found in the title
(any order; case, accents, punctuation and a leading article ignored; one slip allowed in words of 4–7 letters, two in
longer ones; music also matches on its artist). Results are ranked, best first. The `q` filters of `/api/activity` and
`/api/events` are word-by-word as well: each word must occur in at least one searched column.

---

# v0.8: Recap with days, people, rewatches

`GET /api/recap` gains, all within the same period and scope as the rest of the response:

```jsonc
{
  "totals": { …, "movie_watch_s": 0, "episode_watch_s": 0, "track_watch_s": 0 },
  "genres": {"count": 16, "plays": 480, "watch_s": 0} | null,   // distinct genres; plays and time of titles that have any genre
                                                                  // (top_genres[0].watch_s / genres.watch_s = the top genre's share)
  "people": {                                                     // most watched cast and crew, 5 each, by watch time
    "actors":    [{"id": "…", "name": "…", "has_image": true, "plays": 0, "watch_s": 0, "titles": 3, "top_title": "…"}],
    "directors": [ … same shape … ]
  },
  "rewatch": {"sittings": 0, "rewatches": 0, "share": 0.12} | null,
  "days": [{"date": "2026-03-14", "plays": 3, "watch_s": 0}]      // only days with plays, oldest first, server TZ
}
```

- **People** come from the films and shows themselves (an episode counts towards its show's cast). Only actors (the
  first 12 billed per title) and directors are kept. A person's portrait is `GET /api/img/item/{person id}`.
  They are read with the library, in a second, smaller request per library (`IncludeItemTypes=Movie,Series`,
  `Fields=People`); until the first library read after upgrading, both lists are empty.
- A **sitting** is one film or episode on one local day (plays of at least 5 minutes). A **rewatch** is a sitting with
  something that already had one in the period: `rewatches = sittings − distinct titles`, `share = rewatches / sittings`.
  Picking a play up again on the same day is not a rewatch.

---

# v0.8.1: People

`GET /api/items/{id}` gains `"people": [{"id","name","kind": "Actor"|"Director","role": "…"|null,"has_image": true}]`:
directors first, then the cast in billing order. An episode or season answers with its show's. Empty until the
library has been read by 0.8.0 or newer.

`GET /api/people/{id}` (common filters): one actor or director. `404` for an id nobody in the library carries.

```jsonc
{
  "person": {"id": "…", "name": "…", "has_image": true, "is_actor": true, "is_director": false, "titles": 13},
  "totals": {"plays": 0, "watch_s": 0, "users": 0, "titles_watched": 0, "last_played_at": 0|null},
  "titles": [{"id","name","type": "Movie"|"Series","year","removed": false,"kinds": "Actor"|"Director"|"Actor,Director",
              "role": "…"|null,"plays": 0,"watch_s": 0,"last_played_at": 0|null}],   // every title they are in; most watched first
  "watchers": [{"user_id","user_name","plays","watch_s","last_played_at"}]
}
```

Everything counted is within the caller's scope, exactly like `/api/items/{id}`: without `see_everyone` the totals,
per-title figures and `watchers` cover the caller's own plays only. A play of an episode counts towards its show's
people; a play counts once even when the person both acts in and directs the title.

---

# v0.9: Sorting the paginated lists

`GET /api/activity` and `GET /api/events` take `sort` and `dir` (`asc` | `desc`, default `desc`). Rows without a value
for the sorted column come last in either direction, and the default order is always the tiebreaker, so pages stay stable.
An unknown `sort` is ignored (default order), never an error.

| Endpoint | `sort` values | Default order |
|---|---|---|
| `/api/activity` | `when`, `user`, `title` (show name for episodes), `watched`, `progress` (the same rule as `completion`), `client`, `method`, `ip` (ignored without `see_network`) | newest first |
| `/api/events` | `when`, `event`, `type`, `user` | newest first |

Every other table is sorted in the browser (FinUI's data table); those endpoints are unchanged.

---

# v0.9.1: Home network

`is_local` on plays and on a user's address list now means "a private address **or** a known home address". Home
addresses are this network's public IP (looked up, every one ever seen) plus any added by hand; changing either
re-decides `is_local` for the whole history.

`GET/PUT /api/settings` gain `"public_ip_lookup": true` and `"home_addresses": ["203.0.113.7"]` (IP addresses only, at
most 50; anything else is a `400`). The response also carries, read-only:

```jsonc
"known_home_addresses": [{"ip": "203.0.113.7", "source": "lookup"|"manual", "first_seen": 0, "last_seen": 0}],
"public_ip_services": ["checkip.amazonaws.com", "…"]              // who is asked, in order; the host alone (2.3.1): a path,
                                                                 // query or login in FINSTATS_PUBLIC_IP_URL is never shown
```

---

# v0.10: Backups, and the polling intervals

`poll_interval_s` is gone from the settings. In its place: `"active_interval_s": 1` (while something plays) and
`"idle_interval_s": 5` (while nothing does), both 1..60. New: `"backup_every_d": 7` (0 = off, 0..365) and `"backup_keep": 5` (1..100).

All of the following are for **Jellyfin administrators** (`403` otherwise): a backup is everyone's history, and a restore
can bring permissions back. Backup exports try another UTC filename when a completed file or a fresh partial file
occupies the name, without replacing either, including dangling symlinks. They try the current UTC second
and up to 1,023 earlier seconds; exhausting all 1,024 names fails without changing occupied files. Fresh partial files are protected for 15 minutes. Placement requires filesystem hard-link support; without it the
export fails safely. Undo-delete also uses atomic no-replace placement: a concurrently created destination is
preserved, the trash source remains, and the request returns 409.
`{name}` must look exactly like `finstats-backup-YYYYMMDD-HHMMSS.jsonl.gz` (the time in UTC
since 2.3.1; a backup is never written over an existing file); anything else is a `404`. A manager may write one with
`POST /api/tasks/backup/run`; those are kept apart, `backup_keep` of them, and never push an administrator's out.

| | |
|---|---|
| `GET /api/backups` | `{"backups": [{"name","size_bytes","created_at"}], "deleted": [{"name","size_bytes","created_at","deleted_at","purge_at"}], "scheduled": true, "keep": 5, "next_at": 0\|null}`, newest first; `deleted` is the trash, newest deletion first, and never counts toward `keep`. `scheduled` and `next_at` come from the `backup` task's triggers (2.0.4; `every_d` is gone). |
| `POST /api/backups` | Start writing one now. `202`; progress is task `backup` in `/api/tasks`. `409` while one is running. |
| `GET /api/backups/{name}` | The file (`application/gzip`, `Content-Disposition: attachment`), streamed. |
| `PUT /api/backups/{name}` | `{"deleted": true\|false}` → `{"ok": true, "name", "deleted", "deleted_at": 0\|null, "purge_at": 0\|null}`. Moves the file into the trash (`<data>/backups/deleted/`) or back; it is removed for good at `purge_at`, 30 days on. A file in the trash cannot be downloaded or restored from (`404`). `404` when there is no such file where it is asked to move from, `409` when restoring it would replace a backup that has taken its name since. `DELETE` answers `405`. Backups older than `keep` are still removed for good, not moved to the trash. |
| `POST /api/backups/{name}/restore?settings=true` | Restore a stored backup. `202`; task `restore`. |
| `POST /api/backups/restore?settings=true` | The same from an uploaded file: raw request body, at most 4 GB, and it may unpack to no more than 100 times its size (at least 64 MB, never past 64 GB). |

Both restores need a session; a key is refused `403`. The whole file is read before the write lock is taken, and
written in batches, so plays keep being recorded meanwhile; a restore stopped between batches has merged part of the
file, and restoring it again completes it.

`settings` (default `false` since 2.3.1, `true` before) also restores the settings and the permissions; without it the
history alone is merged, and home addresses, muted alerts (they return unmuted) and located titles the library lacks stay
out, while audit rows are marked as restored. With it, the settings never open FinStats wider than it is:
`allow_user_login`, the default permissions and `public_profiles` become what both this install and the backup allow,
`public_url` and `jellyfin_public_url` stay this install's, `public_ip_lookup` and `geoip_download` are on only where
both have them on, `backup_keep` is never lowered and backups are never written less often, the triggers of `backup`,
`geoip`, `sync_users` and `sync_events` stay this install's (2.3.3), a person's grants are narrowed to what both hold, and
somebody with no grants here gets the backup's narrowed to the defaults in force. A restored play counts as imported
whatever source it names (`source_id` `restored:…` for one recorded live), so it is never continued by a restart and
opens no picture before a library read has its title; plays, server log rows and devices dated before 1990 or after
tomorrow are left out, and a play keeps at most 2,000 events. Grants are held one per person, the narrowest the file
gives them, for at most 10,000 people. The finished
`restore` task carries `result: {"plays_imported","plays_skipped","events","other_rows","settings_restored","from_version"}`.

**The file** is gzip-compressed JSON Lines. Line 1: `{"finstats_backup": 2, "app_version", "created_at", "server_name", "servers": [{id, name, jellyfin_id}], "counts": {table: rows}}`
(`2` since 2.5.0, whose ids begin with `1:`; a file that says `1` is from before it and restores as ever, its ids given
the `1:` on the way in. A FinStats older than 2.5.0 refuses a file that says `2`, and a file that says `2` with an id that
is not `1:…` is refused as no backup of FinStats'. `servers` never holds an address or a key).
Every other line: `{"t": "<table>", "r": {column: value}}` for `settings` (the one settings row), `playbacks`, `playback_events`,
`manual_seen`, `user_permissions`, `home_addresses`, `server_events`, `devices`, `security_alerts`, `audit`, `watchlist`,
`located`, `health_dismissed`, `appearance`, `welcomed`, `key_templates`. Rows are matched by column name in both
directions, so backups move between versions. Never in it: the Jellyfin address and API key, sessions, API keys,
connections, notification destinations, public profiles, the library.
Restoring merges: a play already present (same `source_id`, or same user, item and start) is skipped with its timeline;
restored plays are never `active`, and groups, local/remote and library links are worked out again afterwards. A watchlist
entry is merged by its title per person (the same item, or the same kind and any one id), keeping the older `added_at`.
CLI: `finstats backup`, `finstats restore <file> [--with-settings]` (history only unless `--with-settings`, as the
page). In the container, as the data folder's owner: `docker exec -u 1000 finstats finstats …`; FinStats refuses to run
as root over a data folder another user owns.

# v1.1: Timeline

`GET /api/users/{id}/timeline?before=&limit=24&libraries=`: own id, or anyone's with `see_everyone` (`403` otherwise; `404`
for an unknown user). All time, newest first; `min_play_s` applies.
```jsonc
{
  "user": {"id", "name", "has_image"},
  "libraries": [{"id", "name", "collection_type"}],   // the ones this person has played from, for the filter
  "next": "1789675170.3245" | null,                    // pass as `before` for the next page; null = the history ends here
  "stops": [ {"kind": "season"|"album"|"item", "type": "Episode", "id": "<series, track or item id>", "name": "The Rookery",
              "sub": "Season 2" | "<year>" | "<album artist>" | null, "image_item_id",   // the season's poster if it has one, else the show's
              "from": 0, "to": 0,                        // start of the oldest play, end of the newest
              "plays": 4, "titles": 4, "watch_s": 5520, "active": false,   // titles = different episodes/tracks; active = still playing
              "episode_from": 1, "episode_to": 4} ]    // only when the episodes are an unbroken run, else null
}
```
A stop is a run of plays that follow each other and belong together: episodes of one season of one show, tracks of one album,
or one title played again. Anything else in between starts a new stop, so a show can appear many times. A page never ends in
the middle of a stop, and the stops are the same whatever `limit` (1..60) is. `libraries` is a comma-separated list of library
ids (absent = all); ids that are not ids and cursors that are not cursors are a `400`.

# v1.1.2: Recently added

`GET /api/library/recent?limit=30&kind=` (1..60), for everyone signed in: nothing here is about plays, and since 2.3.1 it holds only
what Jellyfin lets the caller see.
`kind` is `movies` (films), `shows` (episodes, folded as below) or `music` (albums); anything else, or none, is every kind.
```jsonc
{ "items": [
  {"kind": "episodes", "type": "Episode", "id": "<series id>", "name": "The Rookery", "sub": "Season 4" | "3 seasons" | "Specials" | null,
   "image_item_id",                       // the season's poster when it is one season with a poster, else the show's
   "added_at": 0,                         // the newest of them
   "day": "2026-09-18",                   // the local day they were added, which is what folds them
   "episodes": 3, "seasons": 1, "season": 4 | null,   // the season, when they are all of one (2.4.0)
   "episode_number": 7 | null, "episode_name": "…" | null},   // only when it is a single episode
  {"kind": "item", "type": "Movie" | "MusicAlbum" | "Video" | "MusicVideo" | "Book" | "AudioBook", "id", "name",
   "sub": "<album artist>" | "<year>" | null, "image_item_id", "added_at": 0, "day": "2026-09-18"}
] }
```
Newest first. Episodes of one show added on the same local day are one entry, however many seasons they span, so a season pack
or a whole imported show takes one place. Series, seasons and single tracks are never entries; removed items are left out.

---

# v1.2: Security, places, impossible travel

Addresses get a place (country, city, a city-centre coordinate) from a city database read locally (`<data dir>/geoip/*.mmdb` or
`FINSTATS_GEOIP_DB`); nothing is asked of anyone per lookup. Everything here needs **both** `see_network` and `see_everyone`
(`403` otherwise); the writes also need `manage`. Without a database the reads still answer, with `"database": null` and empty lists.

`GET /api/security?days=&user_id=`
```jsonc
{ "database": {"kind": "DBIP-City-Lite", "built_at": 0, "dbip": true, "file": "dbip-city-lite-2026-09.mmdb"} | null,
  "can_manage": true, "home_known": true, "open_alerts": 2, "addresses_without_place": 0, "days": 30,
  "places": [ {"label": "Paris, France", "home": false,        // home: every play from the home network, placed where its public address is
               "city", "region", "country", "country_code": "FR", "latitude": 48.85, "longitude": 2.35,
               "plays": 3, "watch_s": 0, "sign_ins": 1, "addresses": 1, "last_seen": 0,
               "users": [{"id", "name", "plays", "sign_ins"}]} ],
  "countries": [{"code": "FR", "name": "France", "plays": 3, "users": 1}],
  "failed": [ {"label", "country_code", "latitude", "longitude", "attempts": 9, "last_at": 0, "events": ["Failed login attempt from admin"]} ],
                                                               // failed sign-ins from outside: only with `see_server`, never with `user_id`
  "now_playing": [ {"user_id", "user_name", "item_name", "series_name", "device_name", "home": true, "place", "latitude", "longitude"} ] }
```
Places count plays in the window plus successful sign-ins (`AuthenticationSucceeded` in Jellyfin's activity log).

`GET /api/security/alerts?status=open|resolved|all&user_id=&page=&per_page=` (default `open`, 25 per page, at most 100; `user_id`
may name several people, comma-separated, as every filter does)
```jsonc
{ "total": 3, "open": 2, "page": 1, "per_page": 25,
  "rows": [ {"id": 1, "kind": "impossible_travel" | "new_country", "severity": "high" | "medium",
             "user_id", "user_name", "has_image", "at": 0,
             "resolved_at": 0 | null, "resolved_by": "alice" | "finstats" | null, "note": "…" | null, "muted": false,
             "details": {
               // impossible_travel
               "from": {"place", "country_code", "latitude", "longitude", "at", "until", "what", "ip", "home"}, "to": {…},
               "pair": "home|40.7,-74.0", "distance_km": 5570, "gap_s": 1200, "overlap": false, "speed_kmh": 16711 | null,
               // new_country
               "to": {…}, "country": "France", "country_code": "FR", "known": 1 } } ] }
```
A *sighting* is a play (for as long as it ran) or a sign-in / new session in the activity log. `impossible_travel`: two sightings of one
person at least `travel_min_km` apart that overlap (`overlap`, no speed) or would need more than `travel_speed_kmh`; one alert per pair
of places per day. `new_country`: the first sighting in a country once the person has a history. Alerts found more than 30 days after
the fact (an import, the first database) are filed as resolved by `finstats`. Alerts are part of backups.

- `POST /api/security/alerts/{id}/resolve` `{ "note": "…"?, "mute": false }` → `{ "ok": true, "also_resolved": 0 }`. Needs a
  session (2.3.3), as `resolve-all` does: a key is `403`. `mute` (impossible travel
  only) also resolves the open alerts for the same two places and stops that pair from reporting for this person again.
- `POST /api/security/alerts/{id}/reopen` → `{ "ok": true }` (clears the note and the mute).
- `POST /api/security/alerts/resolve-all` → `{ "ok": true, "resolved": 5 }`.
- `POST /api/security/database` (`manage`, and like every route here `see_network` and `see_everyone`) → `202`; downloads DB-IP's free
  city database as task `geoip` (`409` while it runs, `400` when the file is set with `FINSTATS_GEOIP_DB`, `429` when a manager started
  it less than a minute ago). Places are worked out again only when a new file was loaded.

`GET/PUT /api/settings` gain `"geoip_download": false` (fetch that file now and monthly), `"travel_speed_kmh": 900` (100..5000) and
`"travel_min_km": 500` (50..5000). Read-only in the response:
```jsonc
"geoip": {"database": {…} | null, "folder": "/data/geoip" /* Jellyfin administrators only */, "from_env": false, "source": "https://download.db-ip.com/free/dbip-city-lite-YYYY-MM.mmdb.gz"}
```

---

# v1.2.2: Languages

Every audio and subtitle track of a file is kept, not only the first: ISO 639-2 codes as Jellyfin reports them, lower case, each once,
in track order, `"und"` for a track without a language. Filled by the library read (and by a Jellystat import for files it describes; a Streamystats export describes none).

- `GET /api/items/{id}`, for a film, episode or other file: `item.audio_languages: ["jpn","eng"] | null` and `item.subtitle_languages`.
  A series or a season has no tracks of its own and gets
  `item.language_coverage: {"episodes": 26, "audio": [{"code": "jpn", "episodes": 26}, {"code": "eng", "episodes": 13}], "subtitles": [...]}`
  over its episodes that exist as files (absent when there are none). Each row of `seasons[].episodes[]` gains `audio_languages`.
  Since 2.4.0 `item.original_language: "jpn" | null` is the language the title was made in (ISO 639-2/T; an episode's or
  a season's is its show's when the show has one), from Jellyfin 12.0 and newer.
- `GET /api/library/insights` gains `audio_languages` and `subtitle_languages`: `[{"name": "jpn", "count": 29, "size_bytes": 0}]`, video
  files that have a track in the language (a file with two languages counts in both), at most 12 and then `"Other"`.

---

# v1.3: Connections (Sonarr, Radarr, Seerr)

FinStats reads from these services and never changes anything in them. **Jellyfin administrators only** (`403` for everyone else, including
`manage`). A key or password is write-only: the API says `has_secret`, never the value, and none of this is part of a backup.

`GET /api/services`
```jsonc
{ "services": [ {"id": 1, "kind": "sonarr", "label": "Sonarr", "name": "Sonarr", "url": "http://192.168.1.10:8989",
                 "has_secret": true, "accept_invalid_certs": false, "enabled": true,
                 "version": "4.0.9" | null, "last_ok_at": 0 | null, "last_error": "Sonarr refused the API key" | null} ],
  "kinds": [ {"key": "sonarr" | "radarr" | "seerr", "label", "what", "example"} ] }
```
Every write answers with the same list.

- `POST /api/services/test` `{kind, url, secret?, accept_invalid_certs?}` or `{id, …}` (whatever is left out is taken from the stored
  connection, so a key need not be retyped) → `{"ok": true, "app": "Sonarr", "version": "4.0.9"}`, or `502` with a sentence that says what is wrong.
- `POST /api/services`: the same body plus `name?`. The connection is tested first and only saved when it answers (`502` otherwise). A missing
  name becomes the kind's, then "Radarr 2". At most 20.
- `PUT /api/services/{id}`: any of `name`, `url`, `secret`, `accept_invalid_certs`, `enabled`; the kind never changes. Changing what
  is needed to connect tests again. Pointing a connection at another host, port or base path throws away everything read from the old one.
- `DELETE /api/services/{id}`: also removes everything that was read from it.

Addresses: `http://` or `https://`, a base path is kept (`/sonarr`), no `user:password@`, `?` or `#` (`400`). FinStats follows no redirect to a
service: a redirect is reported as the error it is. `accept_invalid_certs` switches certificate verification off for that one connection.

`GET /api/auth/me` → `user.features: {"upcoming": true, "requests": true, "downloads": true}`: which optional pages have a connected service behind them.

## Upcoming (Sonarr, Radarr)

Read every 15 minutes (task `sync_upcoming`, which `POST /api/tasks/sync_upcoming/run` starts by hand): monitored episodes and film releases from
7 days back to 90 days ahead. For everyone signed in: a calendar is about the library, like Recently added.

`GET /api/upcoming?days=14&user_id=&mine=`: `days` 1..90 from today (local days); `user_id` is whose shows "follow" refers to (the caller's own
without `see_everyone`, whatever is asked); `mine=true` keeps only what that person follows.
```jsonc
{ "days": 14, "user_id": "<whose>", "entries": [
  {"kind": "episode" | "movie", "release": "air" | "cinema" | "digital" | "physical",
   "day": "2026-09-25",                 // local day; a film only has a day (Radarr's midnight UTC is not a moment)
   "at": 0 | null,                      // episodes: when it airs
   "series_title": "Low Orbit" | null, "title": "Re-entry", "season": 3, "episode": 10, "finale": "season" | "series" | "midseason" | null, "year": 2026 | null,
   "has_file": false,                   // already downloaded
   "item_id": "<series or film in the library>" | null,
   "poster": {"item_id": "…"} | {"service_id": 1, "media_id": 15},   // the second kind is served by /api/img/arr
   "you_follow": true,                  // that person played an episode of the show in the last 120 days (never true for a film)
   "followers": 2, "follower_names": ["alice", "bob"]                  // only with `see_everyone`; otherwise the keys are absent
  } ] }
```
The same episode in two Sonarrs, or the same film in an HD and a 4K Radarr, is one entry (on disk if it is anywhere). A `physical` release of a
film that is already on disk is left out, because a disc date for a copy that arrived weeks ago is no news; its other dates, and the disc date of a film
that is not here yet, are listed as before. Switched-off connections say nothing. Without `see_everyone` there is no count either: on a small server a number is a name.

- `GET /api/img/arr/{service_id}/{media_id}?w=`: the poster of a title that is not in the library yet, proxied from Sonarr or Radarr and cached on
  disk. Both ids are numbers; only posters of titles FinStats itself lists are served (what is on a calendar, what somebody asked for, and, for
  people with `see_downloads`, what is downloading now), never one of a title in the library that Jellyfin hides from the
  caller, and the browser never talks to TMDB.
- `GET /api/items/{id}` gains `item.upcoming` for a series or film with something due in the next 90 days: entries as above, without any of the
  keys about people.

## Requests (Seerr)

Read every 5 minutes (task `sync_requests`), and a pass that has nothing to read costs one row: it asks Seerr for its
newest-modified request, and stops there when that is one it already knows. What is still on its way is looked at again
every quarter hour (a request's own record does not always change when its media arrives), and everything is listed once
a day. Everyone signed in sees **their own** requests; other people's need `see_everyone`, and
without it no count, name or "somebody else watched it" is sent either. A request Seerr cannot tie to a Jellyfin user belongs to nobody and
is only visible to those who may see everyone.

`GET /api/requests?status=&user_id=&q=&sort=&dir=&page=&per_page=`: `status`: `open` | `arrived` | `declined` | all (default); `q` matches the
title; `sort` is one of `when` (default), `title`, `user`, `state`, `arrived`, `watched`; at most 100 per page.
```jsonc
{ "rows": [ {"id": "3:41",                       // <connection>:<Seerr request>
             "media_type": "movie" | "tv", "title": "Low Orbit" | null, "year": 2021, "tmdb_id": 871002,
             "seasons": [1, 2], "is_4k": false,
             "state": "pending" | "approved" | "processing" | "partial" | "available" | "declined" | "failed" | "removed",
             "requested_at": 0, "available_at": 0 | null, "arrived_after_s": 7200 | null,
             "user_id": "…" | null, "user_name": "alice" | null, "has_image": true,
             "item_id": "…" | null, "poster": {"item_id": "…"} | {"service_id": 2, "media_id": 21} | null,
             "watched": true, "plays": 2, "first_play_at": 0 | null,          // by the person who asked, after they asked
             "watched_by_anyone": true, "plays_by_anyone": 3}                 // only with `see_everyone`
          ],
  "total": 42, "page": 1, "per_page": 25 }
```
"Watched" counts plays of the requested title that started at or after the request, are longer than `min_play_s` (at least two minutes), and
for a series only in the seasons that were asked for.

`GET /api/requests/summary?user_id=&days=` (`days` 0 = all time)
```jsonc
{ "days": 0,
  "totals": {"requests": 42, "titles": 39,      // one film asked for in HD and in 4K is one title
             "open": 4, "arrived": 30, "watched": 21, "watched_by_anyone": 24},   // the last only with `see_everyone`
  "median_arrive_s": 7200,
  "trend": [{"month": "2026-09", "arrived": 6, "median_s": 5400}],               // at most 12 months, by the month it was asked in
  "never_played": [ /* rows as above: arrived over two weeks ago, nobody has watched it, one line per title */ ],
  "people": [{"user_id": "…" | null, "user_name": "alice", "requests": 12, "arrived": 10, "watched": 7}]   // only for `see_everyone`, and only when not asking about one person
}
```

`GET /api/items/{id}` gains `item.request`: the oldest request for that title, but only the caller's own unless they have `see_everyone`;
otherwise the key is absent, "arrived after" included.

## Downloads (Sonarr and Radarr)

Live, from memory: the queues of every connected Sonarr and Radarr. They already talk to the download client, whichever it is, and report a
torrent and a usenet download the same way, so FinStats reads them rather than each client's own API. Nothing is stored. Needs the
permission **`see_downloads`** (`403` without it; Jellyfin administrators always have it).

`GET /api/downloads?live=1`: `live=1` means "a page is showing this": the snapshot is then refreshed every 5 seconds for the next 20.
While nobody is looking it is read every 60 seconds if there is anything in the queue, and every 5 minutes if there is not. Opening the page,
connecting a service or a read of Seerr all refresh it at once. The prefetcher never asks for it.
```jsonc
{ "rows": [ {"key": "<download id>:<service>" | "arr:<service>:<title>:<sub>",
             "title": "Low Orbit", "sub": "Season 3 · 3 episodes" | "2026" | null,
             "state": "failed" | "importing" | "downloading" | "stalled" | "queued" | "paused" | "checking" | "unknown",
             "progress": 0.66, "size": 9000000000, "left": 3000000000, "eta_s": 1300,
             "down_bps": 8400000,                              // worked out from what moved since the last reading, 0 when it cannot be
             "release": "Low.Orbit.S03.1080p.WEB-DL" | null,   // what the release is called
             "client": "qBittorrent" | null,                   // the client Sonarr or Radarr handed it to
             "protocol": "torrent" | "usenet" | null, "service_name": "Sonarr" | null,
             "error": "One file was not imported" | null,         // Sonarr's or Radarr's words, with any login or key in an address blanked
             "poster": {"item_id": "…"} | {"service_id": 1, "media_id": 12} | null,
             "item_id": "…" | null,
             "requested_by": {"user_id": "…" | null, "user_name": "maria"} | null} ],   // one's own wish always, anybody else's only with see everyone
  "totals": {"down_bps": 0, "downloading": 3, "queued": 1, "importing": 1, "failed": 0},
  "at": 0, "sources": 2,
  "problems": [{"service": "Radarr", "error": "…"}] }   // to a Jellyfin administrator the failure in words; to anybody else only its kind
                                                     // ("did not answer in time", "refused the API key", "could not be read"), never an address or a redirect
```
Several records with one download id are one row (a season pack, and the episodes it holds); the same id in two instances is two rows,
because each is waiting for its own copy. Worst first: what needs attention is on top. At most 500 rows.

**Without `see_downloads`** a person still learns how far their *own* request has got: rows of `GET /api/requests` and
`item.request` of `GET /api/items/{id}` carry `"download": {"state": "downloading", "progress": 0.66, "eta_s": 1300}` when something in the
queue is that title, and nothing else: no release name, no client, no speed, no other download.

`GET/PUT /api/permissions` gain `see_downloads`.

`GET /api/downloads/history?days=30` (1..3650, `see_downloads`): Sonarr's and Radarr's own history, read every 15 minutes (task
`sync_grabs`; the first read goes back a year, afterwards only what is new). Only `grabbed`, `imported` and `failed` events are kept;
renames, deletions and ignores say nothing about what arrived.
```jsonc
{ "days": 30,
  "totals": {"imported": 144, "grabbed": 154, "failed": 10, "size_bytes": 0},
  "daily": [{"day": "2026-09-20", "imported": 3, "size_bytes": 0, "failed": 1}],       // gap-free local days
  "indexers": [{"name": "A Tracker", "count": 64, "size_bytes": 0}],                   // imports only, at most 12 each
  "quality": [...], "clients": [...], "protocols": [...],
  "failures": [{"at": 0, "title": "Low Orbit", "source": "Low.Orbit.S03E08.1080p", "indexer": "A Tracker", "media_type": "tv"}] }
```

---

# v1.5: Live session tracking

The collector is *told* when something starts instead of asking for it: FinStats keeps one WebSocket open to Jellyfin's `/socket`. There
is no setting: it is how the collector works, and `active_interval_s` / `idle_interval_s` are what it asks at, plus the fallback for a
socket that is not carrying. Nothing else about the API changes: the same rows, the same `/api/now-playing`, only sooner.

Each transport does the half it is good at. **Nothing playing:** FinStats listens and asks for nothing at all. Jellyfin sends a session
list when something changes and nothing in between, so a quiet server is a quiet socket and not a broken one. **Something playing:**
FinStats reads `/Sessions` every `active_interval_s`, because a pause, a seek or a track change is only as sharp as the gap between two
sightings, and because the push carries no `ActiveWithinSeconds`; asking is what ends a play whose client vanished. Jellyfin goes on moving such a
play along for five to ten minutes, so one whose player had been silent for more than four when it ended is kept as ending where the
player was last heard (2.4.0). **Everything paused:**
back to listening after three readings in a row of it, since a frozen position is nothing for a server to report; a single `/Sessions` read stands as a net
(after a minute of silence, and in any case every five minutes), and anyone starting again is pushed and answered within about a
second. Silence means *nothing heard and nothing asked*: a push, a read of FinStats' own and a fresh subscription all start the minute
again, the read the net itself calls for included, and two reads are never closer together than five seconds. So a pause that follows
three minutes of playing asks for nothing at all for the next minute, however long ago the last push was. Measured from the last push
alone, as an earlier attempt did, the clock is already stale the moment the subscription comes back on, since it is off for the whole of a
play: a pause after a minute of one asked at once, and again, and again, 2,625 times in eight seconds until a push happened along. A server that answers the subscription with
nothing at all is believed as long as it answers keep-alives: one read says where things stand, and that is the mode. So `transport` reads `poll` while
something is actually running and `socket` otherwise, with `socket_live` true throughout.

Jellyfin is subscribed to whenever nothing is actually running (idle or all-paused alike) and never while something is, which is the one
moment its pushes would be a second copy of what is already being asked for. Jellyfin normally answers `SessionsStart` at once, whether or not anything is loaded. A server that does
not is polled meanwhile, but not written off: the connection is kept and stays subscribed, `SessionsStart` is re-sent every five minutes,
and the first real push settles it. Neither that silence nor an app left open with nothing playing is ever evidence against the socket. The two never
run at once: FinStats sends Jellyfin `SessionsStop` for as long as it is polling (otherwise the same list would arrive twice, and the
pushed copy is not compressed) and subscribes again on the pass where the last play ends.

A sign-in to FinStats does not touch the socket: it is put to Jellyfin as another device (the id with `-sign-in`, 2.4.1), since Jellyfin
ends every session of a device when one of its tokens is signed out.

A socket that closes, says nothing at all for 90 s (not even an answer to a keep-alive), or never answers `SessionsStart` with a first
session list drops FinStats back to polling at `active_interval_s` / `idle_interval_s` on the next pass, and it keeps trying to reconnect.

`GET /api/tasks` → `collector` gains:
```jsonc
{ "connected": true, "last_poll_at": 0, "active_sessions": 1, "error": null,
  "transport": "socket" | "poll",        // how the list arrived last
  "socket_error": "Jellyfin said nothing for 90s" | null,   // why the socket is not carrying; null while it is
  "socket_live": true,                   // the socket is open and carrying, whatever brought the last list
  "session_mode": "idle_socket" | "playing_poll" | "paused_socket" | "fallback",
  "socket_subscribed": true }            // Jellyfin is being asked to push session lists right now
```
`GET /api/status` carries the same picture, unauthenticated, so that what the collector is doing can be checked from
outside without reading a log:
```jsonc
{ "configured": true, "server_name": "Home Cinema", "version": "1.5.0",
  "session_mode": "idle_socket" | "playing_poll" | "paused_socket" | "fallback",
  "socket_connected": true,        // a WebSocket that is open and answering
  "socket_subscribed": true,       // SessionsStart sent on *this* connection, no SessionsStop after it
  "poll_interval_s": null,         // the beat actually being asked at; null while nothing is asked for
  "sessions_requests_last_min": 0, // /Sessions reads in the last 60 s, counted where they go out
  "mode_since": "2026-09-22T18:16:27Z" }
```
These always hold, and FinStats logs a warning about itself if they ever stop: listening means connected, subscribed and
`poll_interval_s: null`; `playing_poll` means *not* subscribed and a beat that is running; `fallback` always has a beat. A
safety read is not a beat, so it does not appear. `sessions_requests_last_min` is about 60 while something plays and at most 2
while listening, counted at the one gate every `/Sessions` read passes through, so it is what a packet capture counts and not
what the collector believes it asked for; that gate also refuses more than 2 reads in a second or 70 in a minute, whatever asks
it, and says so in the log at most once a minute. Shape only (no names, no titles, not even how many sessions there are),
and answered from memory: no request to Jellyfin, no query.

`GET /api/summary` gains `collector_live` (`socket_live`), for the status bar.

`POST /api/settings/public-ip` 🔒: look this network's public address up **now**, and answer like `GET /api/settings`. This is the only
thing that asks after the first answer: the lookup no longer runs on the 15-minute timer, only once at start-up on an install that has
never learned an address, when `public_ip_lookup` is switched on, and when this is called. `400` when the setting is off.

`GET /api/outbound` 🔒: every destination FinStats can reach, for the **Outbound connections** card. Read from what is already kept;
nothing is recorded for it. Hosts (with ports) only: never a path, never a key.
```jsonc
{ "destinations": [
    {"id": "jellyfin",   "what": "Your Jellyfin server", "hosts": ["jellyfin.example:8096"], "why": "…",
     "state": "always" | "on" | "off",
     "last_at": 0 | null,                  // when it last answered, as far as something already recorded knows
     "error": "…" | null},
    {"id": "public_ip",  "hosts": ["checkip.amazonaws.com", "…"], "state": "on", …},
    {"id": "geoip",      "hosts": ["download.db-ip.com"], "state": "off", …},
    {"id": "service:3",  "what": "Radarr 4K (Radarr)", "hosts": ["nas:7878"], "state": "on", …},
    {"id": "notify:1",   "what": "Household (Discord)", "hosts": ["discord.com"], "state": "on", …} ],   // v1.6: the ones finstats *sends* to
  "reachable": 2, "total": 4 }
```


---

# v1.6: Notifications

Where what FinStats finds is sent. A destination belongs either to the **server** (Jellyfin administrators) or to **one
person** (anybody with `notify`), and FinStats sends nothing at all until one exists: no destination, no request.

Every route here needs `notify`, which administrators always have, and so does being sent anything: a person it is taken
from is sent nothing more, checked again before every try. A person sees and may touch only their own
destinations; an administrator sees every one. **A destination's address is never given back**: a Discord webhook URL
carries its own token, so the answer holds the host and a hint (`shown`), and editing without a new `url` keeps the
stored one, the way a service's API key does.

Nine kinds of destination. Eight are one POST of JSON (`webhook`, `discord`, `slack`, `telegram`, `ntfy`, `gotify`,
`pushover`, `pushbullet`); `email` is the one that is not, and goes over SMTP. Three of them (`telegram`, `pushover`,
`pushbullet`) are always reached at their own service's address, which the catalogue gives as `fixed_url` and which
FinStats fills in rather than asking for.

`GET /api/notifications`
```jsonc
{ "targets": [
    {"id": 3, "kind": "webhook" | "discord" | "slack" | "telegram" | "email" | "ntfy" | "gotify" | "pushover" | "pushbullet",
     "label": "Discord", "name": "Household",
     "shown": "discord.com/…",            // host, and the topic, chat or mailbox where there is one; never the URL
     "scope": "server" | "me", "owner_id": "…" | null, "owner_name": "bob" | null,   // "me": a personal destination, not necessarily the caller's
     "topic": "finstats-abc" | null,      // whatever that kind calls it: topic, chat id, user key, mailbox
     "options": {"from": "finstats@example.com"},   // what that kind needs beyond those; only email has any
     "has_secret": true,
     "events": ["travel", "new_items"],   // the kinds it asked for
     "with_addresses": false,             // IP addresses and coordinates only when this is on (and, on a personal one, its owner has see_network)
     "min_severity": "info" | "warn" | "alert",
     "accept_invalid_certs": false, "enabled": true, "created_at": 0,
     "last_ok_at": 0 | null, "last_error": "…" | null} ],
  "catalogue": {
    "events": [{"key": "travel", "label": "Impossible travel", "what": "…", "severity": "alert",
                "group": "security" | "housekeeping" | "library" | "playback", "group_label": "Security",
                "personal": true}],       // true = it is about a person, so a personal destination needs the right to see it
    "channels": [{"key": "ntfy", "label": "ntfy", "what": "…",
                  "example": "https://ntfy.sh",        // empty when the address is fixed
                  "fixed_url": null | "https://api.telegram.org",   // filled in, never asked for
                  "needs_topic": true, "topic_label": "Topic" | null, "topic_help": "…", "topic_example": "finstats-abc",
                  "secret_label": "Access token (optional)" | null, "secret_required": false,
                  "extras": [{"key": "from", "label": "From address", "help": "…", "example": "…", "required": true}]}],
    "severities": ["info", "warn", "alert"],
    "groups": [{"key": "security", "label": "Security"}] },
  "public_url": "https://finstats.example",   // empty: messages carry no link
  "can_add_server": true, "max_own": 5 }
```

`POST /api/notifications/targets` → `{"target": {…}}`
```jsonc
{"scope": "server" | "me",          // "server" needs to be an administrator; default: "server" for them, "me" otherwise
 "kind": "discord", "name": "Household",
 "url": "https://discord.com/api/webhooks/…",   // required on create unless the kind has a fixed_url; a plain webhook
                                    // may carry a query, the others may not. Email is smtps:// (465) or smtp:// (587)
 "secret": "…",                     // the bot token, the application token, the mail password; optional Bearer for a webhook or ntfy
 "topic": "finstats-abc",           // the field beside the address: ntfy topic, Telegram chat id, Pushover user key, mailbox
 "options": {"from": "finstats@example.com", "username": "finstats@example.com"},   // email only
 "events": ["travel", "new_country", "request_available"],
 "with_addresses": false, "min_severity": "info", "accept_invalid_certs": false, "enabled": true}
```
`PUT /api/notifications/targets/{id}`: the same object, every key optional; what is left out keeps what is stored, and
`kind` and `scope` never change. `DELETE /api/notifications/targets/{id}` → `{"ok": true}`.

`POST /api/notifications/targets/{id}/test` → `{"ok": true}` or `{"ok": false, "error": "Gotify refused the token"}`:
one message down the same path as every other, so a test that arrives proves the real thing works.

`GET /api/notifications/history?limit=50` (max 200): what has been sent lately. A person sees only what went to their own
destinations.
```jsonc
{ "events": [
    {"id": 91, "kind": "request_available", "label": "A request is watchable", "severity": "info", "at": 0,
     "user_name": "alice" | null, "title": "Ready to watch: Winterline", "body": "…",
     "historic": false,               // found more than six hours late: recorded, never sent
     "deliveries": [{"target_id": 3, "target": "Household", "channel": "discord",
                     "state": "queued" | "sent" | "failed", "attempts": 1, "sent_at": 0 | null, "error": null}]} ] }
```

**What goes out.** A webhook is posted this JSON; Discord and Slack get a card each, ntfy and Gotify their own JSON
(title in the body, never in a header, because a title is a film title), Telegram plain text with no `parse_mode` (a film
title is not markup), Pushover and Pushbullet what they take; email is a plain-text letter whose subject is the title:
```jsonc
{"event": "travel", "severity": "alert", "at": 0, "title": "Impossible travel: alice",
 "body": "Oslo, Norway and London, United Kingdom, 1160 km apart, 40 minutes apart.",
 "link": "https://finstats.example/security" | null,      // only when public_url is set
 "user": "alice" | null,
 "fields": [{"label": "Person", "value": "alice"}],       // addresses and places appear here only with with_addresses
 "source": "finstats/1.6.0"}
```

**The rules the server keeps**, all of them tested:
- an event is written once (deduped like a security alert) and delivered per destination, retried on its own clock
  (30 s, 2 min, 10 min, 1 h, then given up on; a `Retry-After` is honoured), at most 20 messages a minute per destination;
- nothing found more than six hours after it happened is ever sent, and no destination is sent anything that happened
  before it existed, so adding one cannot replay a year;
- a personal destination carries exactly what its owner may see in the app: their own rows always, somebody else's play
  or request needs `see_everyone`, somebody else's places need `see_network` as well, and the server's own business needs
  `see_server`;
- a personal destination's address must not resolve into a private or loopback range, nor to the household's own public
  address, checked when it is saved and again before every send, and it is connected to at the address that was checked;
  a name that cannot be looked up is refused in the same words. An administrator's may point anywhere;
- `discord` and `slack` need `https` (`400`): the address is the token. Their text is escaped first and cut after, and
  Discord is sent `allowed_mentions` empty;
- creating or changing a destination needs a session (`403` for a key). An administrator may switch somebody else's
  personal destination off, change what it is told or remove it, never its address, secret, topic, options, address
  switch or certificate check, and is not shown its topic. A stored secret goes only to the scheme, host and port it was
  saved for: a change or a test naming another needs the secret again (`400` at its field). Tests are counted per sender,
  at most as many a minute as anything else;
- destinations are sent to side by side (four at once), 5 s a message and 30 s a letter; one that times out three times
  in a row is left alone for ten minutes;
- mail is encrypted or it does not go: `smtps://` from the first byte, `smtp://` must upgrade with STARTTLS. There is no
  third option, and no path by which the password is sent in the clear. A certificate of your own making is the same
  administrator-only switch (`accept_invalid_certs`) every other connection has.
- a mail server is read no further than any reply could be (1 MiB over a whole letter, no read waiting longer than
  10 s), and a Test stops after as long as a queued letter may take (2.3.1).


## `GET /api/jellyfin/jobs` 🔒: what your Jellyfin is doing right now

Needs *see the server*. Jellyfin's own scheduled tasks, read live (at most one read of Jellyfin every 3 seconds however
many people are watching), with the hidden ones included: "what is running" must not leave something out because
Jellyfin's dashboard does not draw it. FinStats only ever reads this; there is no way in the code to start, stop or
change a task on Jellyfin.

```jsonc
{ "jobs": [
    {"id": "…", "key": "MediaSegmentDetect", "name": "Detect and Analyze Media Segments", "category": "Library",
     "state": "Running" | "Idle" | "Cancelling", "running": true, "hidden": false,
     "progress": 68.4 | null,               // only while it runs
     "eta_s": 420 | null,                   // only ever a measured estimate; see below
     "watching_since": 0 | null,            // when finstats first saw this run, which may be long after it began
     "unchanged_for_s": 0 | null,           // how long the percentage has been standing still
     "what": "Goes through your episodes looking for the parts a player can offer to skip …",
     "known": true,                         // false: the sentence is Jellyfin's own, or says there is none
     "description": "…",                    // Jellyfin's own words, whatever they are
     "schedule": ["every day at 03:00", "every 12 hours"],
     "next_at": 0 | null,                   // only from an interval trigger, which is measured from the last run
     "last_result": "Completed" | "Failed" | "Aborted" | "Cancelled" | null,
     "last_error": "…" | null, "last_run_at": 0 | null, "last_duration_s": 200 | null} ],
  "running": 1, "fetched_at": 0,
  "error": "Jellyfin did not answer" }       // only when it did not; the jobs are then the last thing it said
```

**`eta_s` is an estimate, and the shape of the answer says so.** Jellyfin reports a percentage and never when the
current run started, so FinStats times the run by watching it. The rate is measured against the most recent reading far
enough back to say anything (at least 0.5% ago and at least 5 s ago, within a 15-minute memory), so a job that speeds up
or slows down is described by the pace it has now rather than the one it averaged, and a job creeping a percent every
few minutes is still measurable at all.

**The watching is the backend's, and starts before the first call.** The task lists FinStats reads anyway (the
library-scan check every 5 minutes, the server details every 15) notice a run, and from then on FinStats reads the whole
list itself every 10 seconds for as long as anything runs (2.0.4), whether or not a page is open. So a page opened on a
running job is answered with an `eta_s` measured over the last minutes, not one it has to watch into being. Idle, nothing
extra is asked of Jellyfin. This endpoint's own read is still at most every 3 s, and a page reading it spares the
backend's. A job Jellyfin reports at 0% the whole time (a library scan's first phase does) has no rate to measure,
and stays `null` until the percentage moves.

**When nothing has been measured, `eta_s` is `null` and stays `null`.** There is a tempting number to put there (how
long the last run took, applied to the fraction that is left), and it is a guess: it knows nothing about how much of
*this* run has already happened, it does not move while the job does not, and on a page it is indistinguishable from an
estimate that was earned. FinStats does not offer it. The page shows a cycling ellipsis in place of the number, and
`last_duration_s` sits beside it for anyone who wants to judge for themselves. The page writes "ETA" in front of the
ellipsis, so the dots read as an estimate that cannot be given yet rather than as a page still loading.
`unchanged_for_s` is what makes a slow job legible rather than a broken page, and `watching_since` is when FinStats
started watching, not when Jellyfin started the job.

Running jobs come first, then whatever ran most recently.

---

# v1.6.4: Licences

`GET /api/licenses` (any signed-in user): what FinStats is built on, and the licence each part is under. It is the
same for every caller and cannot change while the process runs, so it is rendered once at the first call and handed out
unchanged after that; it runs to about half a megabyte of licence text (≈ 55 KB over the wire, compressed).

```jsonc
{
  "version": "1.6.4",                        // the running version
  "components": [
    {"name": "finstats", "version": "1.6.4", "license": "GPL-3.0-only",
     "repository": "https://github.com/finstats/finstats",
     "notices": [253],                       // indices into "notices" below; may be empty
     "kind": "app" | "bundled" | "crate"}
  ],
  "notices": [
    {"file": "LICENSE-MIT", "text": "Permission is hereby granted, free of charge…"}
  ]
}
```

**The texts are deduplicated, not summarised.** Hundreds of crates ship the same MIT wording, so each distinct text
appears once in `notices` and every component points at the ones it carries. Nothing is retyped from memory: each text
is a licence file as its own project wrote it, read out of the crate sources by `tools/make-third-party.py` and
compiled in as `THIRD-PARTY.json`. `kind` separates the three halves: `app` is FinStats itself under the GPL, `bundled`
is what is shipped or read but is not a crate (the fonts, the map outlines, the city database), and `crate` is the
generated dependency list. A component with an empty `notices` has no licence file to show; its SPDX `license` is then
all there is to say.

`cargo test` fails while `THIRD-PARTY.json` does not cover every package in `Cargo.lock`, so a dependency cannot be
added without its licence being recorded.

---

# v1.8: Playback insights

What the timeline of every play adds up to. Pure reads over `playbacks` and `playback_events`; nothing new is collected.

## `GET /api/items/{id}` gains `insights` and per-episode `users` / `finished`

A film or episode answers where its plays stopped:

```jsonc
"insights": {
  "runtime_s": 7020,             // the axis: the item's runtime, or the longest a play reported
  "bucket_s": 120,               // the grid: 30 s for a short episode, 120 s for a film, never more than 60 buckets
  "plays": 41,
  "measured": 9,                 // plays that know where they stopped (finstats' own, Streamystats' with a runtime): the stop is that
  "estimated": 32,               // the rest (Jellystat keeps how long it ran): the stop is taken as that, from 0:00
  "curve": [1.0, 0.98, …],       // share still watching at each bucket edge, from the start to the runtime (n + 1 points)
  "rewinds": [0, 0, 3, …],       // per bucket: seeks that landed there from further on (n counts)
  "subtitles": [0, 2, …]         // per bucket: plays whose first subtitle change, to a track, happened there
} | null
```

`null` for anything but a film or an episode, under three plays in scope, or without a runtime to draw on. The stop rule
is the one `completion` has always used, made explicit: `position_s` when FinStats saw the play end, else `duration_s`.
The two are never mixed silently: `measured` and `estimated` always travel with the curve. Rewinds and subtitle
switch-ons exist only for plays FinStats recorded itself. A seek shorter than 20 s was never recorded, so a short rewind
is invisible by design.

A show's `seasons[].episodes[]` gain `"users": 3` (distinct people who started the episode, in scope) and
`"finished": 2` (plays that stopped at 90 % of the runtime or later). "Everyone quits episode three" is people who
never press play on episode four, which `users` in episode order shows.

`GET /api/activity/{id}` events gain `"from_s": 1632 | null`: a seek's origin as a number beside its label (the
position playback was expected at when it jumped; `position_s` is where it landed). Filled once for every seek already
kept, and by a restore for a backup from before it existed.

## `GET /api/stats/files` (common filters) 🔒 *see everyone*

Files worth a look, from everyone's plays in the window. Without *see everyone* every list is `[]` (200): from one
person's own plays they would be noise, and a title in "files nobody gets into" is a fact about other people's viewing.

```jsonc
{
  "broken": [                    // started three times or more, never past thirty seconds; newest tried first
    {"id": "…", "name": "Broken Reel", "type": "Movie", "series_id": null, "series_name": null,
     "plays": 3, "users": 2, "longest_s": 12, "last_tried_at": 1790000000, "clients": ["Jellyfin Web", "Kodi"]}
  ],
  "rewound": [                   // backwards seeks per play, from plays finstats recorded; two plays and three rewinds at least
    {"id": "…", "name": "Mumbled", "type": "Movie", "series_id": null, "series_name": null,
     "plays": 2, "rewinds": 4, "per_play": 2.0, "hot_s": 1260}   // hot_s: the minute they cluster in
  ],
  "subtitled": [                 // plays whose first subtitle change was to a track within ten minutes; two at least
    {"id": "…", "name": "Clear", "type": "Movie", "series_id": null, "series_name": null,
     "plays": 3, "switched_on": 2, "share": 0.67, "typical_s": 350}
  ]
}
```

The broken list is built **without the minimum play length**: that setting is exactly what a broken file's plays never
reach. Jellyfin's activity log carries no playback errors, so the plays are the only witness. Movies and episodes only,
up to 25 broken and 15 of each of the others.

---

# v1.9: Watched together

`GET /api/stats/groups` (common filters) answers what the **Together** page draws, alongside the keys the dashboard and
profile cards have always read. Nothing new is collected: the sessions are the groups `group_id` already marks.

```jsonc
{
  "totals": { "sessions": 12, "together_s": 61200, "person_s": 130000, "people": 4,
              "watch_s": 400000,            // everything the scoped people watched in the window, in company or not
              "share": 0.31 },              // their time in group sessions ÷ watch_s; null when nothing was watched
  "previous": { "sessions": 9, "together_s": 40000, "people": 3, "share": 0.25 } | null,   // the same window right before; null for all time
  "bucket": "day" | "week",
  "series": [ { "date": "2026-09-20", "together_s": 5400, "alone_s": 7200 } ],   // gap-free, like every series
  "pairs": [ { "members": [{"user_id": "…", "user_name": "alice", "has_image": true}, {"…": "bob"}],
              "sessions": 5, "together_s": 21000, "last_at": 1790000000,
              "top_title": {"id": "…", "name": "Low Orbit", "image_item_id": "…", "sessions": 3} | null } ],   // at most 20
  "people": [ { "user_id": "…", "user_name": "alice", "has_image": true, "together_s": 21000, "alone_s": 60000, "total_s": 81000, "share": 0.259 } ],
  "companions": […], "titles": […], "recent": […]   // as before; a recent session also carries its "group_id"
}
```

Two rules. **A pair's time together is the shorter of the two stays**, which is theirs alone. A session's own
`together_s` (the second-longest stay) describes any two of its members, so an evening of three counts for each of its
three pairs. **A session belongs whole to the bucket it started in**; `alone_s` is what the scoped people watched in that
bucket minus their time inside sessions that started in it, never below zero.

Scoping is the caller's, as everywhere: without *see everyone* the pairs are the caller's own, `people` is the caller
alone (a companion's name is theirs to see; a companion's time alone is not), and `previous` and `series` follow the same
pin. `min_play_s` applies to `watch_s` and the series' totals, not to the sessions themselves, which are at least two
minutes long by construction.

# v1.10: API keys, calendar feed, audit

## API keys

A key is a second credential for one person: `fs_` + 64 hex characters (67 in all), shown **once** when it is
made or rolled and stored only as a hash. It is sent as `Authorization: Bearer fs_…` (scheme case-insensitive, spacing
tolerant). **Header beats cookie**: a request carrying both is judged on the header, and an invalid header is `401`
even with a valid cookie beside it.

Since 2.5.0 a key says what it may do:

- **permissions**: a list of `group:level`, where level is `read` or `edit` (reading included);
- **people**: `me` (its maker's own data alone) or `everyone` (as far as its maker sees everyone);
- **addresses** it may or may not be used from, and **when** it begins and ends.

**A key never holds more than its maker.** What a request may do is what the key was given *and* its maker may do, both
read on that request: take *see everyone* from somebody and their keys see no more than they do, give it back and the keys
have it again. Somebody who may no longer sign in, or is disabled or deleted in Jellyfin, has no working keys. An
administrator's key with `people: "me"` reaches nobody else's plays, recap, destinations or keys. Whom its maker watched
together with is part of their own plays, as it is for anybody who sees only their own.

What a key was not given is missing from the answers of what it was: `remote_ip`, `device_id` and `is_local` need
`addresses:read`, file paths `server:read`, whichever endpoint they are in. `GET /api/auth/me` through a key answers its
`permissions` as they are for that request.

**Keys made before 2.5.0 work as they did.** One with the scope `full` has every permission there was, for everyone's data
where its maker sees everyone; a `calendar` one has `calendar:read`. They can be changed to less.

### Permissions

| Group | `read` | `edit` | Its maker needs | Only with `people: "everyone"` |
|---|---|---|---|---|
| `now_playing` | What is playing right now | – | nothing more than to sign in |  |
| `activity` | Plays and their timelines | Move plays to the trash, and take them back | *(edit)* manage FinStats |  |
| `statistics` | Plays and watch time in figures and charts, and the people who watch | – | nothing more than to sign in |  |
| `recap` | A year in review, and its cards | – | nothing more than to sign in |  |
| `library` | Libraries, titles, people and their pictures | Attach plays to the title they belong to, when Jellyfin has lost track of it | *(edit)* manage FinStats and see everyone | *(edit)* |
| `health` | What is missing or wrong in the libraries, with file paths | Dismiss findings, and bring them back | see the server; *(edit)* manage FinStats as well |  |
| `upcoming` | Episodes and films on their way from Sonarr and Radarr | – | nothing more than to sign in |  |
| `calendar` | The feed a calendar app subscribes to, with what is coming up | – | nothing more than to sign in |  |
| `requests` | What has been requested in Seerr, and how far it has got | – | nothing more than to sign in |  |
| `downloads` | What is downloading now, and what was downloaded before | – | see what is downloading |  |
| `watchlist` | Your own watchlist | Add and remove titles, and mark them as seen | nothing more than to sign in |  |
| `recommendations` | What is recommended to you, and why | Thumbs, ratings, blocks and preferences, and how random it is | nothing more than to sign in |  |
| `profile` | Your own look and public profile | Change your look | nothing more than to sign in |  |
| `notifications` | Notification destinations, and what was sent to them | Send a test to a destination | be sent notifications |  |
| `keys` | The list of API keys, never the keys themselves | – | nothing more than to sign in |  |
| `server` | The Jellyfin server: its devices, disks, log and file paths | – | see the server |  |
| `plugin` | Everybody’s rows for the FinStats Recommendations plugin’s home screen | The same, asked with the seasons of the plugin’s settings | Jellyfin administrator | yes |
| `addresses` | IP addresses, device ids and whether a play was at home, wherever they are shown | – | see network details |  |
| `security` | Where people watch from, and the security alerts | Open alerts again, and download the location database | see network details and see everyone; *(edit)* manage FinStats as well | yes |
| `tasks` | The scheduled tasks, and how they went | Run tasks, and change when they run | manage FinStats |  |
| `settings` | FinStats’ settings | Change FinStats’ settings, apart from who gets in | manage FinStats |  |
| `imports` | An import that is waiting to be matched to your users | Import history from Jellystat, Streamystats and Tautulli | manage FinStats and see everyone | yes |
| `connections` | Everything FinStats connects to, with the addresses | – | Jellyfin administrator |  |
| `backups` | The backups, which hold everybody’s whole history | Make a backup | Jellyfin administrator | yes |
| `audit` | Who did what in FinStats | – | Jellyfin administrator | yes |
| `access` | What each person may do, and who has a public profile | – | Jellyfin administrator | yes |

### Endpoints for keys

```jsonc
// Key
{ "id": 7, "name": "Home Assistant",
  "permissions": ["now_playing:read", "tasks:edit"],   // each group once, at its highest level
  "people": "me" | "everyone",
  "ip_allow": ["192.168.1.0/24"], "ip_deny": [],        // addresses and ranges, as they are judged
  "created_at", "updated_at": null, "rolled_at": null, "starts_at": null, "expires_at": null,
  "last_used_at": null, "last_used_ip": null,
  "user_id", "user_name", "has_image", "mine": true,
  "lost": ["tasks:edit"] }   // listed, and no longer its maker's, so it opens nothing; "everyone" is in it too
```

| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/api/keys` | – | `{keys: [Key], max: 20}`: the caller's own; everybody's for a Jellyfin administrator (through a key, only one for everyone). Never the key itself. |
| GET | `/api/keys/permissions` | – | The selector: `{areas: [{key, label}], groups: [{key, label, area, levels: [{level, permission, what, grantable, everyone}]}], templates: [{key, label, what, permissions, people}], may_everyone, saved: [Template], saved_max: 20}`, in the reader's language. `grantable`: the caller may give a key it. `everyone`: only to a key for everyone. A template holds what the caller may give of it. `saved`: the caller's own templates, by name, each `{id, name, permissions, people, created_at}`, with every permission it was saved with that this version knows. |
| GET | `/api/keys/verify` | – | What the key sent with the request is: `{id, name, permissions, people, starts_at, expires_at, user: {id, name}}`, `permissions` and `people` as they **work now**. `400` without a key. |
| POST | `/api/keys` | `{name, permissions, people, ip_allow?, ip_deny?, starts_at?, expires_at?}` | `201 Key` and `key: "fs_…"`, the only time it is answered. |
| PUT | `/api/keys/{id}` | the same, whole: what is left out is none | `Key`. Its maker alone (`403` for an administrator, `404` for anybody else). At once, for the next request and for an open live connection. |
| POST | `/api/keys/{id}/roll` | – | `Key` and a new `key`; the old one stops at once. Its maker alone. |
| DELETE | `/api/keys/{id}` | – | `{ok: true}`; the key is gone (the audit log keeps the record). Own keys, or anyone's for an administrator; `404` otherwise. |
| POST | `/api/keys/templates` | `{name, permissions, people}` | `201 Template`: a template of the caller's own, to start keys from. One of the same name is replaced. It opens nothing itself, so it may hold what its maker may not give: a key made from it is checked when it is made. `400 {"error", "field"}` for `name` (1 to 60 characters), `permissions` (none, or one that does not exist) or `people`; `400` without a field at 20 templates. |
| DELETE | `/api/keys/templates/{id}` | – | `{ok: true}`. One's own; `404` otherwise. Keys made from it stay as they are. |

`POST` and `PUT` refuse with `400 {"error", "field"}`, where `field` is the one the refusal is about: `name` (1 to 60
characters), `permissions` (none, one that does not exist, one the caller does not hold, or one that needs `everyone` on a
key for `me`), `people`, `ip_allow` / `ip_deny` (at most 20 each: an address, or a range such as `192.168.1.0/24`),
`starts_at`, `expires_at` (in the past, before the start, or more than ten years away). The one without a `field`: a person
holds at most 20 keys that have not run out.

The four writes need a **session**: a request authenticated by a key cannot make, change, roll or revoke keys (`403`), so a
leaked key has no successors. `last_used_at`/`last_used_ip` are written at most once a minute per key.

**Addresses.** `ip_deny` is read first, then `ip_allow` when it names anything. The address is the one FinStats believes the
request came from; behind a reverse proxy that is not named in `FINSTATS_TRUST_PROXY`, or that does not say whose request
it passes on, there is none to judge and a key with either list is refused. A refusal is `403`, is not a use of the key,
and is in the audit log as `key_refused`, once an hour per key.

### What each endpoint takes

What an API key needs for each endpoint. An endpoint that takes **a signed-in browser** is never opened by a key: what it
does would outlast it. A key that holds `edit` of a group has `read` too.

<!-- Written from FinStats' src/grants.rs; its QA (the api stage) holds the two together. -->

| Endpoint | Takes |
|---|---|
| `GET /api/status` | no credential |
| `POST /api/setup/test` | no credential |
| `POST /api/setup` | no credential |
| `POST /api/auth/login` | no credential |
| `GET /api/auth/quick-connect` | no credential |
| `POST /api/auth/quick-connect` | no credential |
| `POST /api/auth/quick-connect/{id}` | no credential |
| `DELETE /api/auth/quick-connect/{id}` | no credential |
| `POST /api/auth/logout` | no credential |
| `GET /api/auth/me` | any key |
| `GET /api/keys/verify` | any key |
| `GET /api/openapi.json` | any key |
| `GET /api/changelog` | any key |
| `GET /api/licenses` | any key |
| `GET /api/live` | `now_playing:read` or `statistics:read` or `downloads:read` |
| `GET /api/now-playing` | `now_playing:read` |
| `GET /api/activity` | `activity:read` |
| `GET /api/activity/{id}` | `activity:read` |
| `PUT /api/activity/{id}` | `activity:edit` |
| `GET /api/users/{id}/timeline` | `activity:read` |
| `GET /api/summary` | `statistics:read` |
| `GET /api/stats/overview` | `statistics:read` |
| `GET /api/stats/top` | `statistics:read` |
| `GET /api/stats/heatmap` | `statistics:read` |
| `GET /api/stats/playback` | `statistics:read` |
| `GET /api/stats/insights` | `statistics:read` |
| `GET /api/stats/split` | `statistics:read` |
| `GET /api/stats/spans` | `statistics:read` |
| `GET /api/stats/files` | `statistics:read` |
| `GET /api/stats/groups` | `statistics:read` |
| `GET /api/users` | `statistics:read` |
| `GET /api/users/{id}` | `statistics:read` |
| `GET /api/users/{id}/shows` | `statistics:read` |
| `GET /api/recap` | `recap:read` |
| `GET /api/recap/cards/{chapter}` | `recap:read` |
| `GET /api/recap/cards.zip` | `recap:read` |
| `GET /api/libraries` | `library:read` |
| `GET /api/libraries/{id}` | `library:read` |
| `GET /api/libraries/{id}/titles` | `library:read` |
| `GET /api/library/insights` | `library:read` |
| `GET /api/library/recent` | `library:read` |
| `GET /api/items/{id}` | `library:read` |
| `GET /api/people` | `library:read` |
| `GET /api/people/{id}` | `library:read` |
| `GET /api/search` | `library:read` |
| `GET /api/img/item/{id}` | `library:read` |
| `GET /api/theme/item/{id}` | `library:read` |
| `GET /api/img/user/{id}` | any key |
| `GET /api/library/missing` | `library:edit` |
| `GET /api/library/missing/{id}/candidates` | `library:edit` |
| `POST /api/library/locate` | `library:edit` |
| `GET /api/library/health` | `health:read` |
| `GET /api/library/health/findings` | `health:read` |
| `POST /api/library/health/dismiss` | `health:edit` |
| `POST /api/library/health/undismiss` | `health:edit` |
| `GET /api/upcoming` | `upcoming:read` |
| `GET /api/upcoming.ics` | `upcoming:read` |
| `GET /api/calendar.ics` | `calendar:read` |
| `GET /api/requests` | `requests:read` |
| `GET /api/requests/summary` | `requests:read` |
| `GET /api/downloads` | `downloads:read` |
| `GET /api/downloads/history` | `downloads:read` |
| `GET /api/img/arr/{service_id}/{media_id}` | `upcoming:read` or `requests:read` or `downloads:read` |
| `GET /api/me/watchlist` | `watchlist:read` |
| `GET /api/me/watchlist/keys` | `watchlist:read` |
| `POST /api/me/watchlist` | `watchlist:edit` |
| `DELETE /api/me/watchlist/{id}` | `watchlist:edit` |
| `POST /api/me/seen` | `watchlist:edit` |
| `GET /api/me/recommendations` | `recommendations:read` |
| `GET /api/me/recommendations/why/{item_id}` | `recommendations:read` |
| `GET /api/me/recommendations/feedback/{item_id}` | `recommendations:read` |
| `GET /api/me/recommendations/blocks` | `recommendations:read` |
| `GET /api/me/recommendations/blocks/preview` | `recommendations:read` |
| `GET /api/me/recommendations/preferences` | `recommendations:read` |
| `GET /api/me/recommendations/settings` | `recommendations:read` |
| `GET /api/me/recommendations/features` | `recommendations:read` |
| `POST /api/me/recommendations/opened` | `recommendations:edit` |
| `PUT /api/me/recommendations/feedback/{item_id}` | `recommendations:edit` |
| `POST /api/me/recommendations/blocks` | `recommendations:edit` |
| `DELETE /api/me/recommendations/blocks` | `recommendations:edit` |
| `PUT /api/me/recommendations/preferences` | `recommendations:edit` |
| `PUT /api/me/recommendations/settings` | `recommendations:edit` |
| `GET /api/me/appearance` | `profile:read` |
| `PUT /api/me/appearance` | `profile:edit` |
| `PUT /api/me/welcomed` | `profile:edit` |
| `GET /api/me/public-profile` | `profile:read` |
| `PUT /api/me/public-profile` | **a signed-in browser** |
| `POST /api/me/public-profile/reset` | **a signed-in browser** |
| `GET /api/notifications` | `notifications:read` |
| `GET /api/notifications/history` | `notifications:read` |
| `POST /api/notifications/targets/{id}/test` | `notifications:edit` |
| `POST /api/notifications/targets` | **a signed-in browser** |
| `PUT /api/notifications/targets/{id}` | **a signed-in browser** |
| `DELETE /api/notifications/targets/{id}` | **a signed-in browser** |
| `GET /api/keys` | `keys:read` |
| `GET /api/keys/permissions` | `keys:read` |
| `POST /api/keys` | **a signed-in browser** |
| `PUT /api/keys/{id}` | **a signed-in browser** |
| `POST /api/keys/{id}/roll` | **a signed-in browser** |
| `DELETE /api/keys/{id}` | **a signed-in browser** |
| `POST /api/keys/templates` | **a signed-in browser** |
| `DELETE /api/keys/templates/{id}` | **a signed-in browser** |
| `GET /api/server` | `server:read` |
| `GET /api/plugin/home` | `plugin:read` |
| `POST /api/plugin/home` | `plugin:edit` |
| `GET /api/server/capacity` | `server:read` |
| `GET /api/jellyfin/jobs` | `server:read` |
| `GET /api/events` | `server:read` |
| `GET /api/security` | `security:read` |
| `GET /api/security/alerts` | `security:read` |
| `POST /api/security/alerts/resolve-all` | **a signed-in browser** |
| `POST /api/security/alerts/{id}/resolve` | **a signed-in browser** |
| `POST /api/security/alerts/{id}/reopen` | `security:edit` |
| `POST /api/security/database` | `security:edit` |
| `GET /api/tasks` | `tasks:read` |
| `POST /api/tasks/{id}/run` | `tasks:edit` |
| `PUT /api/tasks/{id}/triggers` | `tasks:edit` |
| `DELETE /api/tasks/{id}/triggers` | `tasks:edit` |
| `GET /api/settings` | `settings:read` |
| `PUT /api/settings` | `settings:edit` |
| `POST /api/settings/public-ip` | `settings:edit` |
| `POST /api/import/jellystat` | `imports:edit` |
| `POST /api/import/streamystats` | `imports:edit` |
| `GET /api/import/tautulli` | `imports:read` |
| `POST /api/import/tautulli` | `imports:edit` |
| `DELETE /api/import/tautulli` | `imports:edit` |
| `POST /api/import/tautulli/run` | `imports:edit` |
| `POST /api/import/tautulli/misplaced` | `imports:edit` |
| `GET /api/outbound` | `connections:read` |
| `GET /api/services` | `connections:read` |
| `POST /api/services` | **a signed-in browser** |
| `POST /api/services/test` | **a signed-in browser** |
| `PUT /api/services/{id}` | **a signed-in browser** |
| `DELETE /api/services/{id}` | **a signed-in browser** |
| `GET /api/backups` | `backups:read` |
| `GET /api/backups/{name}` | `backups:read` |
| `POST /api/backups` | `backups:edit` |
| `POST /api/backups/restore` | **a signed-in browser** |
| `PUT /api/backups/{name}` | **a signed-in browser** |
| `POST /api/backups/{name}/restore` | **a signed-in browser** |
| `GET /api/audit` | `audit:read` |
| `GET /api/permissions` | `access:read` |
| `PUT /api/permissions/defaults` | **a signed-in browser** |
| `PUT /api/permissions/users/{id}` | **a signed-in browser** |
| `GET /api/public-profiles` | `access:read` |
| `DELETE /api/public-profiles/{id}` | **a signed-in browser** |
| `GET /api/public/{token}` | no credential |
| `GET /api/public/{token}/img/{item_id}` | no credential |
| `GET /api/public/{token}/avatar` | no credential |

## The calendar feed

`GET /api/calendar.ics?key=fs_…&days=90&mine=1`: a subscribable iCalendar of what Sonarr and Radarr have coming, the
same rows as `/api/upcoming` for the same person, as far ahead as `days` (1–90, default 90). `mine=1` (or `true`)
keeps it to the shows and films the caller follows.

**This is the one place a credential is accepted in the address.** A subscribed calendar can send no header, so the
feed reads `?key=` (a Bearer header works too); it **never** reads the cookie, so a link cannot open a feed in a
browser that happens to be signed in. Only a key whose one permission is `calendar:read` is taken from the address, which
every log on the way keeps; any other key with `calendar:read` opens the feed in the header. A key that can stand in an
address can never be changed into more (`400`): make another. Titles Jellyfin hides from the key's owner are left out.

The answer is `text/calendar; charset=utf-8`, `Cache-Control: private, no-store`, CRLF line ends, folded at 75 octets:

```
BEGIN:VCALENDAR / VERSION:2.0 / PRODID:-//finstats//EN / CALSCALE:GREGORIAN / METHOD:PUBLISH / X-WR-CALNAME:FinStats: coming up
BEGIN:VEVENT
UID:{service_id}-{episode|movie}-{external_id}-{release}@finstats     // the upcoming row's own key, stable across syncs
DTSTAMP:…Z
DTSTART:20260921T141320Z            // an episode: its moment, and DURATION:PT1H
DTSTART;VALUE=DATE:20260921         // a film: the whole day, DTEND the next day
SUMMARY:Low Orbit S03E10 · Re-entry   // a film: "Title (2026) · In cinemas" / "· On disc"
CATEGORIES:Episode | Film
DESCRIPTION:Season finale. \n Already here. \n You watch this. \n <public_url>/items/{id}   // what applies; the link only when public_url is set and the title is in the library
URL:<public_url>/items/{id}
END:VEVENT
```

The feed **names nobody by construction**: the query behind it carries no user name or count, only whether the
caller follows the title, because a subscribed calendar syncs through somebody's cloud.

## The audit log: Jellyfin administrators only (🔒)

Every write path in FinStats leaves a row: who did it, from where, through which key if any, to what, and how it
went. Reads leave none. `GET /api/audit` pages through it.

| Query | Meaning |
|---|---|
| `page`, `per_page` | as `/api/events` |
| `q` | word-by-word over the user name, the target and the detail |
| `kind` | one of the kinds below; an unknown one answers an empty page |
| `user_id` | rows by one person |
| `sort`, `dir` | `when` (default, newest first), `kind`, `user`, `outcome`; anything else falls back to `when` |

```jsonc
{ "total": 412, "page": 1, "per_page": 50,
  "rows": [ { "id": 9, "at": 1790000000, "kind": "setting_changed", "user_id": "…", "user_name": "alice", "has_image": true,
              "ip": "192.168.1.10", "key_id": null, "key_name": null, "target": null,
              "detail": { "changed": [ { "key": "min_play_s", "from": 60, "to": 90 } ] }, "outcome": "ok" } ],
  "kinds": ["sign_in", "setting_changed", "…"] }   // the kinds present, for the filter
```

Kinds: `sign_in`, `sign_in_failed` (the name as typed, outcome `failed`), `sign_in_refused` (a valid password but no
right to sign in; `detail` of both is `{"via": "quick_connect"}` when it was with a code, 2.5), `sign_out`, `setup_completed`, `key_created` (its name, permissions, people, addresses and times), `key_changed` (what changed, with `from` and `to`),
`key_rolled`, `key_revoked`, `key_used` (a key's first use), `key_refused` (used from an address it may not be used from;
outcome `refused`, once an hour per key),
`setting_changed` (only the keys that changed, with `from` and `to`; settings hold no secret), `task_schedule_changed`, `permissions_changed`,
`service_added|changed|removed` (kind and name, never the address or key), `target_added|changed|removed` (name,
channel, whose), `backup_made` (no actor when the schedule wrote it) / `backup_restored` / `backup_deleted` /
`backup_downloaded` / `backup_undeleted`, `task_run`, `import_started` / `import_finished` (plays imported and skipped, or the error),
`play_deleted` / `play_undeleted` (title, person, start), `plays_deleted` (the copies a corrected Tautulli wire moved to
the trash, together), `trash_purged` (no actor; how many plays and backups went,
nothing else), `title_located`, `alert_resolved` / `alert_reopened`, `finding_dismissed` / `finding_undismissed`,
`appearance_changed`, `welcomed`, and those of public profiles (*v1.11*). A row is kept a year, is written even when the action it records
failed (`outcome: "failed"`), and never fails the action for not being written. The `audit` table is part of
backups; `api_keys` is not.

# v1.11: Public profiles and shareable cards

The first answers given without an account. They are built by `public.rs` from what one person published and nothing
else, and each of them answers the same `404 {"error": "Profile not found"}` when the server switch (`public_profiles`,
off by default, Jellyfin administrators only) is off, the link is unknown or was reset, the profile is unpublished or was
taken down, or its owner was removed, disabled or may no longer sign in. Every figure counts only plays that **ended
before the last local midnight at least a day ago** (`active = 0`), recent plays included, so a page changes once a day
(2.3.1; before, the cut-off moved with every request). Responses carry `X-Robots-Tag: noindex, nofollow`. An answer is
worked out once a minute at most per link and language, requests arriving together share it, and its plays are read
again within seconds of a change. The cards (`card.png`, `recap/{chapter}`, `recap.zip`) are drawn in `en-US` whatever
the request asks, with no `Vary: Accept-Language`, one at a time in a short queue of their own (`503` when it is full).

## Without an account

| Method | Path | Response |
|---|---|---|
| GET | `/u/{token}` | The page, HTML, with its link preview (`og:title`, `og:description`, `og:image` = the profile card; absolute when `public_url` is set). |
| GET | `/u/{token}/card.png?kind=profile\|recap` | A 1200×630 PNG. `profile` needs `totals` or `habits` published, `recap` needs `recap`. `Cache-Control: public, max-age=3600`. |
| GET | `/api/public/{token}` | `{name, avatar, totals?, habits?, recap?, recent?}`; an unpublished section is absent, not empty. |
| GET | `/api/public/{token}/img/{item_id}?w=` | A poster, only for an `image` the answer lists and FinStats has (the rule of `/api/img`). |
| GET | `/api/public/{token}/avatar` | The owner's picture, only when `avatar` is true. |

`totals`: `{plays, watch_s, movies, episodes, tracks, top_series, top_movies, top_tracks}`, each list up to five
`{name, sub, plays, watch_s, image}`. `habits`: `{longest_streak_days, active_days, heatmap: {plays, watch_s}, genres: [{name,
watch_s}]}`. The grid is `[weekday, Monday = 0][hour]`, the shape `charts.js` draws; there is no current streak.
`recap` (the ready year): `{year, plays, watch_s, active_days, persona: {title, line}|null, top_series, top_movie,
top_genre, longest_streak_days}`, never the rank among other people, the apps or the records. `recent`: up to ten
`{day: "YYYY-MM-DD", name, sub, image}`. `name` is the name the owner typed, `""` for none; never the Jellyfin login name.

## The owner's side (a session; a key is refused `403`)

| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/api/me/public-profile` | – | `{server_enabled, published, url, display_name, show_avatar, sections: {totals, habits, recap, recent}}`; `url` is `null` until the first save. |
| PUT | `/api/me/public-profile` | `{published, display_name (≤ 60), show_avatar, sections}` | The same; the first save mints the link. `409` while the server switch is off. |
| POST | `/api/me/public-profile/reset` | – | The same, with a new `url`; the old link is gone. `404` before the first save. |
| GET | `/api/public-profiles` 🔒 *Jellyfin administrators* | – | `{enabled, profiles: [{user_id, user_name, display_name, published, sections, created_at, updated_at}]}` |
| DELETE | `/api/public-profiles/{user_id}` 🔒 *Jellyfin administrators* | – | `{ok: true}`: unpublished, the owner's choices kept. `404` when it was not published. |

`/api/auth/me` gains `user.features.public_profiles`. Audit kinds: `profile_published`, `profile_changed`,
`profile_unpublished`, `profile_link_reset`. `public_profiles` is not in backups: a restore never brings a link back.

# v2.0: Recap 2026

## `GET /api/recap` grows

Parameters gain `scope`: `user` (default) or `server`. `server` is the whole server's year, **Jellyfin administrators
only** (`403` for anyone else, whatever they were granted; `400` for an unknown scope): every title and total and the
persona of the house, with `rank`, `clients` and `together.companions` taken out and `scope.kind = "server"`.

New keys, each `null` when there is nothing to say:

| Key | Shape |
|---|---|
| `together` | `{evenings, together_s, share, top_title: {id, name, image_item_id, evenings} \| null, companions: [{user_id, user_name, has_image, evenings, together_s}] /* ≤ 3, a person's year only */, people_in_company /* the server's year only */}` |
| `finished` | `{series: [{id, name, image_item_id, episodes, finished_on}], count, dropped: [{id, name, image_item_id, seen, total}], dropped_count}`, a person's year only. Finished: every file episode seen, the last inside the year. Dropped: begun in the year, under half seen, nothing played for 60 days before the year closed (or before now). |
| `requests` | `{made, available, watched, top: [{title, year, item_id, image_item_id}]}`: Seerr requests made in the year; `watched` counts those played by the requester after they arrived. `null` when no request was ever recorded. |
| `versus` | `{year, plays, watch_s, active_days}`: the calendar year before; `null` for `last12` or when that year had no plays. |
| `story` | The chapters that have a card, in order: keys of `year, numbers, shows, films, music, genres, persona, rhythm, days, records, together, finished, asked, versus`. |

## The year as cards

| Method | Path | Response |
|---|---|---|
| GET | `/api/recap/cards/{chapter}?year=&user_id=&scope=` | A 1080×1920 PNG of one chapter, for whoever may open that year. `404` for a chapter the year has no card for. |
| GET | `/api/recap/cards.zip?…` | Every card, `01-year.png` onwards, as one stored ZIP (`Content-Disposition: attachment; filename="finstats-2025.zip"`). |
| GET | `/u/{token}/recap/{chapter}` | The same for a published year, without an account (`Cache-Control: public, max-age=3600`). |
| GET | `/u/{token}/recap.zip` | …and all of them. Both `404` exactly like the rest of `/u/` when the year is not published. |

A card is drawn from a typed copy of the year that has no field for another person, a rank or an app: it never names the
people someone watched with. In the app a card carries no name at all; a published one carries the owner's chosen name, the
server's year the server's name. `GET /api/public/{token}`'s `recap` is now that copy (`{label, whose, totals, top_series,
top_movies, top_tracks, genres, persona, hours, weekdays, days, records, together, finished, asked, versus}`), with `story`
beside it listing its cards.

## Notifications

A new event kind, `recap_ready` (Library group, the person it is about): in December, once per person who watched that year,
"Your 2025 in review is ready" with a link to `/recap?year=2025`.

# v2.0.2: Open in Jellyfin

`GET /api/items/{id}` gains `item.jellyfin_link`: Jellyfin's web app on that title's page
(`{base}/web/#/details?id={id}`), or `null` for a title Jellyfin no longer has. `base` is the setting
`jellyfin_public_url` (where people open Jellyfin, which is often not the address FinStats connects to) or,
while it is empty and only for a Jellyfin administrator (2.3.1), the address FinStats connects to; anybody else is
then answered `null`. Library health's `jellyfin_link` follows the same rule. `jellyfin_public_url` is an http(s) address naming a host
(`400` otherwise) and, being a link everyone follows, only a Jellyfin administrator may set it (`403` for anyone else).


# v2.1: Watchlist

## Your own list

Every endpoint acts on the caller and takes no `user_id`: nobody (not `see_everyone`, not a Jellyfin administrator)
reads or changes somebody else's list. A session or a full key may use them; a calendar key is refused `403`. Nothing is
written anywhere but FinStats' own database, and nothing is audit-logged.

| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/api/me/watchlist` | – | `{user: {id, name, has_image}, entries: [Entry]}`, newest first. |
| POST | `/api/me/watchlist` | `{item_id}`, or `{kind, tmdb_id?, tvdb_id?, imdb_id?, title, year?}` | `{id, created}`: `201` when added, `200` when it was on the list already. |
| DELETE | `/api/me/watchlist/{id}` | – | `{ok: true}`; `404` when the entry is not the caller's. |
| GET | `/api/me/watchlist/keys` | – | `{entries: [{id, kind, item_ids, tmdb_id, tvdb_id, imdb_id}]}`, newest first. |

`/api/auth/me` gains `user.features.watchlist: true`; a page offers the list only where it is there.

Only films and shows go on a list: `kind` is `Movie` or `Series`, and an `item_id` that is anything else, that the
library does not have, or that Jellyfin hides from the caller (2.3.1), is `404`. An entry for a title Jellyfin hides
from its owner never says it is on the server. A title outside the library needs at least one id (TMDB and TVDB ids are digits and may
be sent as numbers, an IMDb id is `tt` and digits) and a name of at most 300 characters; `year`, when given, is
1870–2200. Anything else is `400` with a sentence saying why. If the ids already name a title in the library, the entry
is attached to it at once. A list holds at most 1,000 titles; one more is `400`.

Adding what is already there (the same item, a copy of it in another library, or the same kind with any one of its ids)
answers the entry that is there. `keys` is what a page needs to show the toggle without a request per poster: `item_ids`
is every item in the library that shares one of the entry's ids (a film in an HD and a 4K library is one title), plus the
item it was added from.

`Entry`: `{id, kind, title, year, added_at, item_id, tmdb_id, tvdb_id, imdb_id, state, progress, request, next, poster}`.
`title` and `year` are the snapshot kept with the entry; `item_id` is the title in the library now (the lowest id of its
copies), `null` when it is not there. `state` is worked out when the list is read and never stored; the first that holds:

| `state` | When |
|---|---|
| `watched` | Seen by the profile's rule: a play that reached 80%, Jellyfin's played flag, or a mark by hand. A show when every episode on disk (no specials) is. Stays on the list until its owner removes it. |
| `started` | In the library and begun: a film played but not that far, a show with some episodes seen or begun. |
| `on_server` | In the library, not begun. |
| `requested` | Open in Seerr (pending, approved, processing or partly there). |
| `coming_up` | Sonarr or Radarr has a date in the next 90 days. |
| `left_library` | It was in the library and is not any more. |
| `not_on_server` | None of these. |

`progress` is `{seen, total}` for a show somebody has begun, else `null`; of several copies the one furthest along
counts. `request` is `{by_you: true}` for the caller's own request, and `{by_you: false, user_name}` for somebody else's,
which is only ever sent to somebody with `see_everyone`: without it, another person's request is not mentioned at all,
exactly as on the Pipeline page. `next` is `{day, at, release, season, episode}` from the calendar, `null` without one.
`poster` is `{item_id}` for a title the library has or had, else `{service_id, media_id}` for one on the calendar or in a
request the caller may see (served by `/api/img/arr/…`), else `null`.

Watchlists are part of a backup (they are somebody's own and Jellyfin cannot give them back), and a restore merges them
per person and title, keeping the older date, and attaches them to the library as it is.

## `GET /api/upcoming` entries carry their ids

Every entry gains `tvdb_id` and `tmdb_id` (the show's for an episode, the film's for a release; `null` where the service
has none), so a title that is not in the library yet can be put on a watchlist by them.

## Notifications: `watchlist_available`

A new event kind (Library group): a film or show somebody put on their watchlist has arrived in the library, once per
person and title, only for a title that came after it was put on the list, and nothing older than the last few hours.
It is **only ever somebody's own**: it goes to that person's own destinations and to no other, a server destination
and an administrator's included, and it is left out of `GET /api/notifications/history` for everyone but that person.
It is ticked on no destination until its owner ticks it. The catalogue in `GET /api/notifications` marks such kinds
`own_only: true`; the page offers them only to a destination of one's own.

## Library health 🔒 *see server details*

What is wrong with a file only shows beside its neighbours. FinStats works the findings out after every library read
and every look for metadata changes, never on a request, and only reports: nothing here changes anything in Jellyfin.
Nothing in an answer is about plays or people; the one name is who dismissed a finding.

`GET /api/library/health?library_id=` →

```jsonc
{
  "computed_at": 1767225600,        // null until the first library read of 2.2.0 has worked them out
  "total": 12,                      // to look at, dismissed ones left out
  "wasted_bytes": 3000000000,       // what copies of the same thing spend twice, dismissed ones left out
  "kinds": [ {"kind": "gap", "count": 3, "dismissed": 1, "wasted_bytes": 0} ],  // every kind, in the order below
  "libraries": [ {"id": "…", "name": "Shows", "count": 7} ]   // every library with something to look at, whatever library_id says
}
```

`GET /api/library/health/findings?kind=&library_id=&dismissed=&sort=&dir=&page=` → one page of 25:
`{"total", "page", "page_size", "items": [Finding]}`. `dismissed=1` lists the ones set aside instead of the ones to look at.
`sort` is `title` (default), `wasted`, `found` or `kind`; anything else is the default order.

```jsonc
// Finding
{
  "key": "gap:{series id}:1",       // kind and subjects: the same at every recompute
  "kind": "gap", "item_id": "…",    // where a click leads: the film, the show, or the episode
  "title": "Low Orbit", "year": 2020, "image_item_id": "…", "removed": false,
  "libraries": [{"id": "…", "name": "Shows"}],
  "evidence": { … },                // by kind, below
  "wasted_bytes": null,             // copies only
  "found_at": 1767225600,           // first found; a rescan keeps it
  "dismissed": false, "note": null, "dismissed_at": null, "dismissed_by": null,
  "jellyfin_link": "https://jellyfin.example.com/web/#/details?id=…"
}
```

| `kind` | `evidence` |
|---|---|
| `gap` | `{season, from, to, files, missing: [[4, 5], [8, 8]]}`: episode numbers missing between a season's lowest and highest file. A file of several episodes counts whole; season 0 and episodes without a number are left out, and nothing is said about the end of a season. |
| `season_drift` | `{differs: ["resolution", "range", "codec"], seasons: [{season, episodes, resolution, range, codec}]}`: each season's usual look; one finding per show. |
| `episode_drift` | `{season, episode, differs, resolution?, season_resolution?, range?, season_range?}`: a file unlike its own season (a season of at least 4 files, 75% of them alike). Codec mixes inside a season are not findings. |
| `copies` | a film: `{files: [File], resolutions}`; a show: `{episodes, examples: [{season, episode, files: [File]}]}` (at most 20): the same thing twice in one resolution class. `wasted_bytes` is everything but the largest copy. |
| `versions` | a film: `{files: [File], resolutions: ["4K", "1080p"]}`; a show: `{episodes, resolutions}`: copies in different classes, often deliberate; never counted as waste. |
| `thin` | a film: `{resolution, codec, bitrate_bps, threshold_bps}`; a season: `{season, files, of, lowest_bps, highest_bps, episodes: [{id, episode, resolution, codec, bitrate_bps, threshold_bps}]}`. Only the first version of an item is stored, so an item with several is judged by its first. |
| `dub` | `{language, full: [1, 2], none: [3], partial: [{season, episodes, of}]}`: an audio language that covers some seasons fully and others not at all. |
| `unidentified` | `{type, year, path}`: a film or show with no provider id at all. |

`File` = `{id, library_id, resolution, codec, size_bytes, path, season, episode}`. Resolution classes are `4K`, `1080p`,
`720p` and `SD`, by width (a cropped 1920×800 is 1080p) or height (a pillarboxed 1440×1080 is too). Copies follow the
rule the watchlist and Pipeline use: films or shows of one type that share a TMDB, TVDB or IMDb id, unless the ids
among them lead to different titles; a show's episodes are copies through it, by season and episode number.

`POST /api/library/health/dismiss` with `{"key", "note"}` → `{"ok": true}`; `404` when there is no such finding, `400`
for a note over 500 characters. `POST /api/library/health/undismiss` with `{"key"}` → `{"ok": true}`; `404` when it was
not dismissed. Both need *manage FinStats* **and** *see server details*. A dismissal holds while the values behind the
finding do: a replaced file or a re-encoded season brings it back if it is still true. Recorded in the audit log as
`finding_dismissed` and `finding_undismissed`. Dismissals travel with a backup and a restore keeps one this database
already has; the findings themselves are worked out again and are not in a backup.

# v2.2: Appearance

How FinStats looks is each person's own: a FinUI preset's code as FinUI create makes it
(`https://finui.finstats.no/create/`), one letter or digit per choice, such as `0101`.

`GET /api/me/appearance` → `{"finui_preset": "0101"}` (`""`: FinUI as it ships). `PUT /api/me/appearance` with
`{"finui_preset"}` sets the caller's and nobody else's, and answers the same shape; `""` takes it back; `400` for a code that
names no option. Anyone signed in; recorded in the audit log as `appearance_changed`. It travels in a backup, and a restore
keeps a choice this install already has for the same person.

`GET /assets/finui.css` (no sign-in needed, as before) answers in the look of whoever's session cookie asks: FinUI's
stylesheet, then the preset's tokens (FinUI's own generated file of each chosen option,
`/assets/finui/p/{axis}/{option}.css`, in axis order, after a comment naming the code) with an ETag of its own and
`Cache-Control: private, no-cache`, `Vary: Cookie`, and `Cross-Origin-Resource-Policy: same-origin` as the API has
(2.3.1), so only FinStats' own pages may load it: a page on another port could otherwise read from it whether the
visitor is signed in and which preset they chose. Signed out, or nothing chosen: FinUI as it ships. The choices and their
names are `/assets/finui/create/presets.json`, FinUI's file.

## A title's page in Jellyfin, from anywhere

`/api/auth/me` gains `user.jellyfin_details`: a title's page in Jellyfin is this followed by its id. It also says
`user.public_url`, the address FinStats is reached at without a trailing slash (`null` when none is set), for links made
in a page such as a calendar feed's: the settings that hold it are a manager's to read.
It reads like `"https://jellyfin.example.com/web/#/details?id="` and comes from the address an administrator set for "Open in Jellyfin";
while none is set it is `null` (2.3.1: the address FinStats connects to is usually one inside the house, and is not told to
everybody signed in), except to a Jellyfin administrator, who gets that address. It is `null` before Jellyfin is set up. The context menu offers "Open in Jellyfin" on any link to a title
with it, where the answer that drew the link had no `jellyfin_link` to give.

# v2.3: The live channel

One WebSocket per tab, from FinStats to its own pages, carrying what changes on its own: what is playing, what is
downloading, and the status bar's numbers. Pages still load over HTTP; the socket only says that something a page
already shows has changed. Every endpoint it stands in for (`/api/now-playing`, `/api/downloads`, `/api/summary`) stays
as it is, for scripts and as the fallback.

`GET /api/live` with `Upgrade: websocket`, and `?lang=` with a language tag (`?lang=nb-NO`) for the language its frames speak (a WebSocket carries no header
of the page's own; otherwise as any request). Credentials are the session cookie, or `Authorization: Bearer fs_…` for a
client that is not a browser; **never a key in the address** (the calendar feed's `?key=` is that feed's alone). With a key
each topic is the permission its own endpoint takes (`now_playing:read`, `downloads:read`, and `statistics:read` for
`summary`), and a key with none of them is `403`; changed, its open connection hears `denied` for what it lost and is sent
what it was given, and rolled or revoked it is closed with `4401`. An `Origin` that is not FinStats' own is refused (`403`), exactly as for a write, so a page on
another site cannot open it with the cookie its browser would attach; behind a reverse proxy `X-Forwarded-Host` counts
only with `FINSTATS_TRUST_PROXY`. `X-Forwarded-Proto: wss` counts as `https` (2.4.0), as some proxies write the socket's own scheme. No credential `401`, a request that is not an upgrade `426`. One person holds at most
20 connections (a tab each): the twenty-first is let in and their oldest is closed with code `4429`, as the oldest
session gives way to a new sign-in. A page in a browser's back/forward cache keeps its socket until the browser lets
the page go, so a seat it holds must not stand in anybody's way. A page closed with `4429` polls, as below.

Every message is a JSON text frame. The page sends:

```jsonc
{"type": "subscribe", "topics": ["now_playing", "summary"]}   // the whole state of each comes at once
{"type": "unsubscribe", "topics": ["downloads"]}
{"type": "visible", "visible": true}                            // the tab is on screen (or not)
{"type": "ping"}                                                // does this connection still carry? answered pong at once
```

FinStats sends:

```jsonc
{"type": "hello", "v": 1, "topics": ["now_playing", "downloads", "summary"]}   // on opening: the topics this person may have
{"type": "now_playing", "v": 1, "data": {"sessions": [Session]}}               // data: exactly what GET /api/now-playing answers them
{"type": "downloads", "v": 1, "data": {…}}                                       // GET /api/downloads (needs see what is downloading)
{"type": "summary", "v": 1, "data": {…}}                                         // GET /api/summary
{"type": "denied", "v": 1, "topic": "downloads"}                                // not permitted, or no longer
{"type": "pong", "v": 1}                                                         // the answer to a ping, and nothing else
```

A path that dies without closing (a laptop woken, a proxy that dropped it) closes nothing on the page's side, and on a
quiet evening nothing is pushed: FinStats' own pages ping every 30 s while visible and when shown again, and poll as below
when no pong comes within ten seconds. FinStats gives up a connection whose page has not read what it was sent within
ten seconds.

`v` is the version of that topic's frame. Each `data` is built by the same function as the endpoint, for the person the
connection speaks for: their own streams only without *see everyone*, no addresses without *see the network*. A frame is
sent when the answer changes and never twice the same:

- `now_playing` when one of *their* streams begins, ends, pauses, resumes, changes item, play method, audio or subtitle
  track or group, or seeks: somebody else's stream changing sends nothing to a person who sees only their own. A position
  only moving on is not pushed: positions travel with each frame, and the page counts the clock. A tab that says it is
  visible again is sent it at once, since a browser slows a hidden tab's clocks.
- `downloads` when the queue was read again (every 5 s while somebody looks, as before).
- `summary` when somebody begins or ends a play, when the collector's state changes, and otherwise every 30 s.

A tab subscribed to `downloads` that says it is visible keeps the queue on its 5-s cadence, like `?live=1` does; a hidden
one does not.

Who the connection speaks for is read again at least every 30 s, and at once when a permission, a default permission or
sign-in is changed, a key revoked, a session signed out, or Jellyfin's users read: what it may see narrows on the next
frame, and a credential that no longer opens FinStats closes it with code `4401`. A sign-in, a sign-out, a revoked key
or one person's grants ask only the connections they concern to look again (2.3.1). A frame the page sends is at most
4 KB, and a page may send 20 messages a second, 40 in a burst: past that the connection is closed with code `1008`. What
`subscribe` and `visible` ask for is answered at most once a second (2.3.3). FinStats pings every 25 s (a proxy
closes a socket that says nothing) and drops a connection that has answered nothing for 80 s.

**Fallback.** A page that cannot open the socket, or loses it, polls the endpoints above at the same intervals as before
(now playing and downloads every 5 s, the summary every 10 s, paused while the tab is hidden), and goes back to the socket
when it can. Behind a reverse proxy that does not pass WebSocket upgrades on, FinStats works as it did, polling.

# v2.3: Capacity

## `GET /api/server/capacity` 🔒 *see server details*

Will this server cope, answered from what FinStats already holds: the busiest moments on record, how fast each disk fills,
and what that says about the server's own settings. FinStats cannot know what the machine *could* do, so nothing here
says how many streams it can take. Worked out after a read of the server's details (every 15 minutes) and after a library
read, never on a request; `null` before the first time.

```jsonc
{
  "computed_at": 1767225600,
  "busiest": [Moment],          // the busiest moment of each spell of playing, busiest first (at most 5): streams, then transcodes; a
                                // spell ends when nothing plays, or when nothing has started or ended for six hours (2.4.1)
  "recent": Moment | null,      // the busiest of the last `recent_days`
  "recent_days": 90,
  "free_space_reported": true,  // Jellyfin 10.11 and newer report it; without it there are no disks, growth only
  "disks": [ {"folders": ["/media/films"], "libraries": ["Films"], "free_bytes": 0, "used_bytes": 0,
              "added_per_month": 0, "months_left": 9.4 | null,     // null: nothing was added in the window
              "window_months": 6, "young": false} ],                // the window this disk was measured over; young: too new to say
  "growth": [ {"library": "Films", "added_bytes": 0} ],              // over the window, by library
  "window_months": 6,
  "findings": [Finding]
}
```

Without `see_everyone` (2.3.1) the answer says `"by_day": true`, a moment's `at` is the local midnight of its day, and
only moments of at least three streams are listed: on a small server the minute of a busy moment names who watched.

`Moment` = `{at, streams, transcodes, hardware, software, unsaid}`: every stream counts, whatever its length, except plays
imported from Tautulli, which are Plex's, another server's; a transcode
is in hardware, in software (Jellyfin said it used none) or unsaid (an older server, or an imported play). A transcode
that kept the picture (only the sound or the container converted) makes no video and counts as direct, as on the
Playback page's hardware chart. A spell is
from the first stream starting to the last one ending; an evening of episodes back to back is one.

A disk is the library folders on the device Jellyfin names (the mount, or the drive on Windows), at the lowest free space
read for them, since Jellyfin reads folder by folder; without a device, the folders that report the same free space. It
fills by the files under its folders (`/` or `\`) that Jellyfin added in its window (by their date added), and
`months_left` is its free space at that pace. A file that took the place of one the library no longer has (the same film,
episode or track in the same library: an upgrade from Radarr or Sonarr, or a file Jellyfin gave a new id) adds only the
difference, a smaller one nothing, unless the one it replaced left more than 30 days apart from its arrival. The window is `window_months` (six), or shorter on
a disk filled more recently: a disk's first month is its filling, not its growth, so the pace is measured from a month after
its first file, and a disk without a month of growth since then is `young`, with no pace (`added_per_month` 0).

`Finding` = `{key, kind, title, evidence, found_at, dismissed, note, dismissed_at, dismissed_by}`:

| `kind` | `evidence` |
|---|---|
| `software_transcodes` | `{days, plays, transcodes, software, hardware, unsaid, most_at_once}`: in the last 90 days, at least 20 transcodes Jellyfin said either way about, none of them in hardware, and transcodes a quarter of plays or more. |
| `scan_busy` | `{interval_s, last_duration_s, duty_pct, items}`: Jellyfin's library scan, by its own last run against its shortest interval, runs a quarter of the time or more. |
| `runway` | `{folders, libraries, free_bytes, added_per_month, months_left, window_months}`: a disk with under six months of space at that pace (over its own window); said again under three and under one. |

Findings are dismissed and brought back with Library health's `POST /api/library/health/dismiss` and `…/undismiss`
(*manage FinStats* and *see server details*, audited as `finding_dismissed` / `finding_undismissed`). A dismissal holds
while the situation does: a new scan interval, or a disk passing three months or one, is looked at again.

# v2.3: Export .ics on Upcoming

`GET /api/upcoming.ics?days=&mine=&user_id=` → `text/calendar; charset=utf-8`, `Content-Disposition: attachment;
filename="finstats-upcoming.ics"`: what Pipeline → Upcoming shows, as a file to import into a calendar app once. It does
not update itself; `GET /api/calendar.ics` with a calendar key is the calendar that stays current.

Anyone signed in, by the session cookie or a full key; a calendar key is refused (`403`) here as on every route but the
feed, and the feed still never takes the cookie. Upcoming's own query: `days` 1–90 (default 14, clamped), `mine=true` for
only the shows the person follows, `user_id` for somebody else's agenda, honoured only with *see everyone* (without it,
always the caller's own). The events are the feed's, built by the same code (`entries_for`, then one `VEVENT` each), so
for the same person and filters the two carry the same events, and it names nobody. Somebody else's agenda says no "You
watch this": the file goes into the calendar of whoever exported it. A read: not audited, and nothing is
asked of Sonarr, Radarr or Seerr.

# v2.3: The make-up of several libraries

`GET /api/library/insights` takes `library_id=a,b`: the make-up of those libraries together. One id answers as before,
and none is every library. The Libraries page and each library's own page pick them in the section's heading.

# v2.3: The welcome

The welcome is asked once a person, whichever browser they first sign in on; what it asks (the language, the formats, the
colours, the layout) stays each browser's own choice.

`GET /api/auth/me` → `user.now_playing` (2.5.0): how many streams `/api/now-playing` shows this person now, so a page can open
at the size it will have; `null` through a key that may not read it.

`user.first_day` (2.5.0): the day their history begins on (`"2025-03-01"`, the server's time zone), their own without
`see_everyone`; `null` while nothing has been played, and through a key without `statistics:read`.

`GET /api/auth/me` → `user.welcomed`: whether this person has been through it, on any browser. `PUT /api/me/welcomed`
(no body) → `{"welcomed": true}`: the caller has been, and nobody else; doing it again changes nothing. Anyone signed in;
recorded once in the audit log as `welcomed`. It travels in a backup, and a restore keeps one this install already has.

# v2.3.1: Library access, and writes that need a browser

## What a person sees of the library follows Jellyfin

Each person sees the libraries Jellyfin's policy opens to them (*Enable access to all libraries*, or the ones named), and
inside those only the titles Jellyfin lists for them under their parental rating limit, blocked and allowed tags and
blocked kinds of unrated item. Jellyfin administrators see everything; somebody whose policy FinStats has not yet read sees
no library at all. The policy is read with the users (every 15 minutes) and at each sign-in. FinStats does not judge
ratings or tags itself: for somebody with a rating limit, tags or unrated rules it asks Jellyfin
`GET /Items?UserId={id}` with the library read's own question (ids only, no images) which titles it lists for them, after a library read and a look for
metadata changes, and only when that person's policy changed, and keeps the list.

Narrowed to it: `GET /api/libraries` and `/api/libraries/{id}` (`404` for a library not opened), `/api/libraries/{id}/titles`,
`/api/items/{id}` (`404`, as for an unknown title), `/api/people` (only people in the caller's titles), `/api/people/{id}` (`404` for somebody in none of the caller's titles),
`/api/search` (titles and people), `/api/library/insights`, the library counts in `/api/stats/overview`,
`/api/library/recent`, `/api/img/item/{id}` (`404`), `/api/me/watchlist` (adding a hidden `item_id` is `404`),
`/api/upcoming`, `/api/upcoming.ics` and `/api/calendar.ics`, and the `new_items` and `watchlist_available` notifications
to a personal destination. **Not narrowed**: the history (one's own plays are one's own; `see_everyone` still sees
everybody's), `/api/users/{id}/shows`, Library health and Capacity (files, for `see_server`), and Unlinked media.

## Writes a key may not make

Whatever permissions it has (the endpoints that are only ever this take **a signed-in browser** in *What each endpoint
takes*), a request with an API key is refused `403` on anything that would outlast the key: `PUT /api/permissions/defaults`,
`PUT /api/permissions/users/{id}`, `PUT /api/settings` naming `allow_user_login`, `default_permissions`, `public_url`,
`public_profiles` or `jellyfin_public_url`, both backup restores, `POST /api/services`, `PUT` and `DELETE /api/services/{id}`,
`POST /api/services/test`, `POST /api/notifications/targets`, `PUT /api/notifications/targets/{id}`,
`DELETE /api/notifications/targets/{id}`, `DELETE /api/public-profiles/{id}` (2.5.0), and (as before) every write to
`/api/keys` and the owner's side of a public profile. So is anything that would switch off what notices a leaked key, or the backups that would undo what
it did: `PUT /api/settings` changing `backup_keep`, `backup_every_d`, `merge_window_s`, `home_addresses`,
`travel_speed_kmh`, `travel_min_km` or the schedule of `sync_users`, `sync_events` or `backup` (sent unchanged they pass; a schedule left out is changed),
`PUT` and `DELETE /api/tasks/{id}/triggers` for those three jobs, `POST /api/security/alerts/resolve-all`,
`POST /api/security/alerts/{id}/resolve` (2.3.3; before, only with `mute`), and `PUT /api/backups/{name}` (2.5.0; before,
only with `deleted: true`).

## Work started by hand waits its minute

A manager (not an administrator) starts each of these at most once a minute, whichever way it is asked for, and is
answered `429` sooner: `POST /api/tasks/{id}/run` (per job), `POST /api/settings/public-ip` and switching
`public_ip_lookup` on, changing `group_window_s` (which regroups the history), and `POST /api/security/database`. Test
messages (`POST /api/notifications/targets/{id}/test`) are counted per sender. A search answers at most 200 characters
and 12 words of `q`.

## Smaller changes

- `GET /api/settings`: `jellyfin_url` and `geoip.folder` only for a Jellyfin administrator (with a key, one that also has
  `connections:read`; so for `problems[].error` of the queue and the fallback of `jellyfin_details` below); `home_addresses` and
  `known_home_addresses` only with `see_network`.
- `GET /api/recap`: `rank` is `null` without `see_everyone`.
- `GET /api/server/capacity`: `by_day` without `see_everyone` (*v2.3: Capacity*).
- `GET /api/downloads`: `problems[].error` is a kind of failure, not the service's words, for anybody but a Jellyfin
  administrator; a key in a queue's words is blanked by its shape as well as its name.
- `/api/auth/me`: `jellyfin_details`, like `item.jellyfin_link`, falls back to the address FinStats reads Jellyfin at only
  for administrators; for everybody else it is `null` until a public address for Jellyfin is set.
- `GET /api/events` and `failed_logins`: somebody else's rows need `see_everyone`, an address in them `see_network`.
- `DELETE /api/import/tautulli` needs `manage` and `see_everyone`, as the rest of the board does.
- A page number far past the end of any paginated list is an empty page, not an error.
- Imported plays need a start and an end between 1990 and tomorrow, in that order; season, episode and end numbers are
  kept only between 0 and 2,147,483,647, from every source.
- A file size past 1 PiB, from any source, is no size, and totals add up without overflowing: one imported size of
  `9e18` made the library overview, insights and library list answer errors for good.
- `GET /api/server`: a disk whose free and used space are below zero or add up past any number is left out of
  `storage`, rather than failing every read of the server.
- `GET /api/recap?year=`: a year outside 1990 to 9998 is answered as no year asked for (the default year), not `500`.
- A notification destination's `name` may hold no control characters (`400` at the field): it is written to the log.
- The activity log (`sync_events`) is read on from its newest row that is not in the future, so one row dated years ahead
  no longer stops it being read.
- A paged read of Jellyfin stops when a page brings no new ids, so a server or proxy that ignores `StartIndex` cannot
  keep a job reading one page until its time limit. A read kept whole (what somebody may see, played and favourite
  flags) keeps what it had instead.
- A published page's preview fills each `{{…}}` once: a display name holding `{{url}}` is shown as written.

---

# v2.4.0: Play your year

`GET /api/recap` gains `play`, what the full-screen story plays (the app's only: a published profile never carries it).
`null` for an empty period.

```jsonc
"play": {
  "shows":  [{"id","name","sub","image_item_id","plays","watch_s","episodes",       // top 20 by watch time
              "months": [12 × plays], "best_month": 3 | null, "first_day": "2026-03-03" | null,
              "days": 4, "weeks_in_a_row": 3}],
  "movies": [{"id","name","sub","image_item_id","plays","watch_s","first_at","runtime_s"}],      // top 10
  "people": [{"id","name","has_image","plays","watch_s","titles","months": [12 × minutes],    // top 20 actors
              // the top five also carry:
              "first_day","days","weeks_in_a_row","top_title": {"id","name","image_item_id"} | null,
              "place": {"position": 2, "of": 5} | null}],
  "people_count": 140,
  "genres": [{"name","plays","watch_s","top_title": {"id","name","image_item_id"} | null}],  // top 5
  "genres_count": 16,
  "wall": ["<title id>", …],                                    // up to 48 posters, most watched first
  "era": {"year": 1990, "decade": 1990, "part": "early" | "mid" | "late",
          "from": {"year","decade","part"} | null, "to": { … } | null,              // the first and second half
          "oldest": {"id","name","year","image_item_id"} | null} | null,
  "new_shows": [{"id","name","image_item_id","first_at","watch_s"}],             // met for the first time, up to 8
  "past": [{"year": 2024, "watch_s": 0, "show": {…} | null, "movie": {…} | null}] // oldest first, up to 8; [] for last12
}
```

- An era is made of the titles' production years, weighted by time watched; the page says it in its own language.
- `place` is where the caller stands among everyone here who watched that actor in the period: a position, never a name,
  `null` alone with them, and `null` without `see_everyone` (as `rank` is). The whole server's year places nobody.

## Fetch missing portraits

`people_images` in `/api/tasks`: `POST /api/tasks/people_images/run` → `202`. Only a Jellyfin administrator (`403` for a
manager, whose `/api/tasks` says `"runnable": false` for it); never scheduled, so `"schedulable": false`. For each person
in the library without a portrait, Jellyfin is asked for `GET /Items/{id}/RemoteImages?Type=Primary` and the first web
address there is downloaded (`POST /Items/{id}/RemoteImages/Download?Type=Primary&ImageUrl=…`). For a person with none
offered, Jellyfin's Identify search is asked (`POST /Items/RemoteSearch/Person` with their name, which changes nothing)
and the picture of a result carrying one of the person's own provider ids (read with `GET /Items?Ids=…&Fields=ProviderIds`)
is downloaded the same way; a namesake's never is. The task's message counts the downloaded people, those with no
picture anywhere, and the unanswered; it fails after five unanswered in a row before any was
answered. `sync_changes` starts afterwards and brings the new portraits in. Audited as `task_run`. These are the only
requests FinStats makes that change anything on Jellyfin, besides creating its API key during setup.

# v2.5: MCP

`POST /mcp`, at the root and not under `/api`, is the same API for AI assistants, in the Model Context Protocol. It takes
the same keys (`Authorization: Bearer fs_…`, never a cookie) and the same permissions: a tool is a request to the routes
here with the caller's own key, and `tools/list` names only the tools that key opens. `GET` and `DELETE` are `405`, a
request without a working key is `401` with `WWW-Authenticate: Bearer`, one whose `Origin` is not FinStats' own is `403`,
a body past 256 KB `413`, and a key that calls more than 300 tools a minute is told to wait. `/.well-known/{path}`, where
a client answered `401` looks for a sign-in server, is a bare `404`: there is none. Setting it up, the tools and what each
takes: [AI assistants (MCP)](mcp.md).

# v2.5: Signing in with Quick Connect

A code approved in Jellyfin instead of a password typed into FinStats. All four routes are public and take no body, and all but the
`DELETE` answer `409` while FinStats is not set up.

`GET /api/auth/quick-connect` → `{"enabled": true}`. `false` when Quick Connect is switched off in Jellyfin, and when Jellyfin
cannot say. Jellyfin is asked at most once a minute, so a switch thrown there shows here a little later.

`POST /api/auth/quick-connect` asks for a code and sets a cookie:

```jsonc
{"id": "5f0c…",            // FinStats' own name for the attempt, 32 hex characters
 "code": "482915",         // what to type into Jellyfin: the user menu, Quick Connect
 "expires_at": 1797273600} // ten minutes after it was asked for, as Jellyfin keeps it
```

The cookie (`finstats_quick`, or `__Host-finstats_quick` on https; `HttpOnly`, `SameSite=Strict`, ten minutes) says which
browser began it, and a browser has one attempt: asking again ends the one before. `409` Quick Connect is off in Jellyfin,
`429` too many codes (below), `502` Jellyfin could not be reached.

`POST /api/auth/quick-connect/{id}`, with that cookie, asks whether the code has been approved. Every two seconds is enough:

| Answer | Meaning |
|---|---|
| `200 {"state": "waiting"}` | Not yet. |
| `200 {"user": …}` and the session cookie | Approved: the same answer as `POST /api/auth/login`. The id is used up. |
| `403` | Approved by somebody who may not use FinStats, or whom Jellyfin keeps to the home network and who is not there. The id is used up. |
| `404` | Run out, used, given up, replaced by a newer code, another browser's, or never an id at all: one answer for all of them. |
| `409` | Quick Connect was switched off in Jellyfin. The id is used up. |
| `502` | Jellyfin could not be reached. The code may still be good: ask again. |

`DELETE /api/auth/quick-connect/{id}` gives the code up. `{"ok": true}` whether or not there was one.

Limits: 10 codes in five minutes for an address (an IPv6 /64) and 50 for an IPv6 /48, counted apart from passwords; a question
about an id that is not there counts as one, and a sign-in that works is not counted. At most 5 codes wait at once for an
address, 15 for a /48 and 60 in all. Past any of them: `429`. Jellyfin is asked about a code at most once a second; asked more
often, FinStats answers `waiting` by itself.

## While the database is updated (2.5.0)

An update that changes the structure of the database (2.5.0 does, once) can take from a second to minutes. FinStats
listens from the first moment and answers with a screen that says how far it is, instead of nothing answering until it
is done. While that runs, and only then:

| Request | Answer |
|---|---|
| any page | The update's page (`200`, HTML). It asks `/api/update` and opens the address it was asked for when FinStats is up. |
| `GET /api/status` | `200 {"updating": true, "failed": false, "version": "2.5.0"}`, so a health check finds a server that is up; `503` with `"failed": true` once the update has stopped and waits for somebody. |
| `GET /api/update` | Below. |
| `POST /api/update/retry` | `202 {"ok": true}` when the update had stopped: it is tried again, as a restart would. `409` while it runs. Refused from another site, as every write is. |
| anything else under `/api`, and `/mcp` | `503 {"error": "…", "updating": true}` with `Retry-After`. |

When the update is done all of this is gone: `/api/update` is `404` and `/api/status` is its usual self, which is how a
script tells that FinStats is up.

`GET /api/update`:

```jsonc
{"state": "running",              // running | done | failed
 "from": "2.4.1", "to": "2.5.0",
 "share": 0.42,                   // of the whole, 0 to 1, never going back
 "steps": [                       // always these seven, in this order
   {"key": "copy",                // copy | server | plays | library | accounts | indexes | check
    "state": "done",              // waiting | running | done | failed
    "fraction": 1.0,              // of this step
    "seconds": 0.2,
    "done": 1, "of": 1},          // only to a signed-in browser; "rate" (plays a second) too, on plays while it runs
   …],
 "weights": [0.10, 0.03, …],      // each step's part of the whole, in the same order
 "started_at": 1797273600, "finished_at": null, "elapsed_s": 12.4,
 "plays": 4291,                   // signed in, once it is done
 "failed": {"kind": "disk",       // disk | other; only when it stopped
            "needs_bytes": 0, "free_bytes": 0,   // signed in
            "said": "…"}}         // an administrator's browser: what the error said
```

Who is asking is read from the session cookie against the database as it was before the update, since nobody can sign in
while it runs. A stranger is told how far it is and never how much there is: no counts, no sizes, no error text. An API
key is a stranger here.

# v2.6: Recommendations

Films and shows each person might like, worked out from what they watched and how far they got, what they said about
it, and the library's genres, people, studios, tags, decades, languages and franchises. Films and shows are two lists,
never one. Everything under `/api/me/recommendations` acts on the caller alone and takes no `user_id`, and holds only
what Jellyfin lets the caller see. A title's id is as everywhere (`1:c41d…`, or bare for the first server).

| Method | Path | Body / query | Answer |
|---|---|---|---|
| GET | `/api/me/recommendations` | `kind=movie\|show`, `count` (10), `feature` (`genre:action`), `seen=1` (what they watched may come too), `collections=0` (no collection cards), `best=1` (the best matches in order, not a draw) | `{items: [Item], feature_blocked, computed_at}`. A draw is new each time; `feature_blocked` says the filter is something they blocked. |
| GET | `/api/me/recommendations/why/{item_id}` | – | `{id, name, kind, match, seen, reasons: [{feature, kind, label, points, watched, examples}], rating, rating_points, watchlist}`; `404` for a title with no score. |
| POST | `/api/me/recommendations/opened` | `{item_id}` | `{ok: true}`: they opened a title they were shown, so it is not tired. |
| GET / PUT | `/api/me/recommendations/feedback/{item_id}` | `{thumb: -1\|0\|1, rating: 1..5\|null}` | `{thumb, rating}`. Both empty forgets it. |
| GET | `/api/me/recommendations/blocks` | – | `{blocks: [{target, label, at}]}`, "Do not recommend". |
| GET | `/api/me/recommendations/blocks/preview` | `target` | `{target, label, movies, shows}`: what a block would hide, for the warning before it. |
| POST / DELETE | `/api/me/recommendations/blocks` | `{target}` / `?target=` | `{ok: true}`. A target is a title (`title:<id>`) or a feature (`genre:horror`, `tag:christmas`). |
| GET / PUT | `/api/me/recommendations/preferences` | `{feature, level}`: love 2, like 1, dislike -1, avoid -2, 0 forgets | `{preferences: [{feature, label, level, at}]}` / `{ok: true}` |
| GET / PUT | `/api/me/recommendations/settings` | `{randomness: 0..100\|null, wildcard_pct: 0..50\|null}`, null is the server's | `{randomness, wildcard_pct, own_randomness, own_wildcard_pct, server_randomness, server_wildcard_pct}` / `{ok: true}` |
| GET | `/api/me/recommendations/features` | `kind`, `of` (`genre`), `q` | `{features: [{feature, kind, label, movies, shows}]}`: what can be filtered on, preferred or blocked. |

`Item` is `{id, name, type, year, runtime_s, community_rating, image_tag, backdrop_tag, genres, seen, match}`, `match`
from 0 to 100: the share of what the person has not watched in that list that the title beats, so their best unwatched
match is 100. Films of one Jellyfin collection come as one item `{id, type: "BoxSet", name, poster_id, genres, seen, match,
items: [Item]}`, unless `collections=0`.

The server's defaults are the settings `recommend_randomness` (35) and `recommend_wildcard_pct` (10).

## `GET /api/plugin/home` and `POST /api/plugin/home` 🔒: the rows of the Jellyfin plugin

Everybody's rows in one answer, for the FinStats Recommendations plugin, which keeps a copy and draws them on Jellyfin's
home screen. Only a Jellyfin administrator's (a key with `plugin:read`, or `plugin:edit` for the `POST`, and everybody's
data), and only titles, never the reasons. Ids here are Jellyfin's own, without the server, since the plugin runs inside
it. `POST` takes the plugin's seasons, all of them, up to 20:
`{seasons: [{key, title, genres, tags, watched, kinds: "movie"|"show"|"both"}]}`. Which are on today is the plugin's
business, by its own calendar; FinStats only fills them.

```jsonc
{"version": 1, "generated_at": 1797273600,
 "users": {"<jellyfin user id>": {"rows": [
   {"key": "picks-movie",            // picks-, new-, newest-, trending-, best-movie|show, franchise, genre-movie|show:<genre>, season:<key>
    "kind": "movie",                 // movie | show | both
    "title": "Picked for you",       // in the language of the request
    "titles": {"en-GB": "…", "nb-NO": "…"},   // in every language FinStats speaks, by tag
    "draws": [["<item id>", …], …],  // a row of picks is drawn three times, shown in turn
    "watched": false}]}}}            // true: what they watched may be in it
```

A row of fewer than three titles is left out. New is added in the last 30 days, and a person gets up to five rows of
their favourite genres in each list.
