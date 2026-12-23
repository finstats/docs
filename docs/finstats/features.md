# What you get

## A live view of your server
See every stream as it happens: who, what, on which device and from where, whether it plays
directly or transcodes, and why. A status bar keeps the essentials in sight on every page.

Coming from Plex? The **Tautulli-style** layout (not affiliated with Tautulli) is a second layout, chosen per browser in Settings → Appearance: a bar across the top
and the stats alone, home, libraries, users, history and graphs, laid out the way a classic Plex stats server is. It loads
only its own half of FinStats, so it is also the quickest way in.

FinStats speaks **23 languages**: every page, the Patch notes and what the server says, with numbers and dates written
the way each language writes them. Each browser picks its own under Settings → Appearance → Language, or simply follows
the browser. English and Norwegian are checked by the maintainer, who speaks them; the others were translated by Claude
Opus 5.5 (high effort), an AI model, and nobody here can check them, so they may hold mistakes, and corrections from
people who speak them are welcome.

## Answers, not just charts

<img src="../../assets/screenshots/playback.png" alt="Playback page: play methods, concurrent streams over time, which clients transcode, how far people get" width="100%">

- **How busy does it get?** Peak concurrent streams over time, and how many of them transcode.
- **Which apps cause transcoding?** Every client, split by direct play, remux and transcode, with the reasons Jellyfin reports.
- **How much leaves the house?** Local versus remote plays and an estimate of data streamed. FinStats knows your
  household's public address, so a phone on the Wi-Fi that goes through your public name still counts as home.
- **Do people finish what they start?** See how far viewers get before they stop.
- **Where do people give up?** Every film and episode draws the shape of it: the share still watching at each minute,
  so "68% stop at four minutes" reads as an opening-credits problem and a show says which episode people never come
  back after.
- **Where do people rewind, and when do the subtitles go on?** On the same chart: the spot several people skipped
  back to is where the dialogue is mumbled, and subtitles going on three minutes in is a finding about that file.
- **Which files are broken?** A title started three times that never got past thirty seconds is a bad remux or a
  missing codec, and FinStats says which apps tried, before a family member has to tell you it doesn't work.
- **What about that week?** Beside 7d, 30d, 90d, 1y and All, **Custom** (since 2.5.0) opens a calendar with a slider over your
  whole history. Type the first and the last day, press them or drag to them, then *Apply*. Those days are compared with as
  many right before them, the ranges you used last are kept there, and the page's address holds them, so a link shows
  somebody else the same days.
- **Want it in a different order?** Every table sorts by any column with a click, and long ones can be filtered as you type.
- **Is it dubbed?** Every title shows the languages of its audio and subtitle tracks. A show says how far a dub goes
  ("English: 13 of 26 episodes"), and each episode lists its own, so you know before you start.
- **Do you watch it in the original?** Since 2.4.0, with Jellyfin 12 or newer, a title names the language it was made in,
  and the Playback page shows how much was watched in it and how much in another.
- **What is my library made of?** Resolutions, codecs, HDR, size per decade, what was added when,
  and the big one: **titles nobody has ever watched**, sorted by how much space they take. For every library at once,
  or only the ones you pick.

## Is the library in order?
**Server → Library health** compares every file with its neighbours and lists what stands out, each with the numbers
that say so: episodes missing in the middle of a season, a season in another resolution than the rest of the show, one
720p episode in a 1080p season, the same film twice (and the space it takes), a file far too thin for the resolution it
claims, a dub that covers two seasons and not the third, and titles Jellyfin never matched with a catalogue. Set aside
what is fine on purpose, with a note; it comes back by itself if the files change. FinStats only reports: it never
deletes, rescans or fixes anything.

**Everybody in it.** Since 2.4.0 the **People** page lists every actor and director in your libraries, with their
portraits: search by name, sort by name or by how many titles they are in, or keep to actors or directors. Each leads
to the person's own page.

**Faces missing?** Some Jellyfin servers never attach a picture to people they saved long ago, and Jellyfin's own
refresh does not help. Since 2.4.0 an administrator can run **Fetch missing portraits** under Settings → Tasks: FinStats
asks Jellyfin to download a picture for every actor and director in your libraries who has none. It is the only thing
FinStats ever changes on your server, and only when you press Run.

## Will it cope?
**Server → Capacity** answers from what FinStats has already seen. The busiest moments on record: how many streams at
once, how many of them transcoded, and whether Jellyfin used hardware for it (a history imported from Tautulli is
Plex's, and is left out). Each evening counts once, also when a play was left paused into the next. How fast each disk fills with what is
added ("films grew 41 GB a month over the last six months; at that pace about nine months of space are left"), where
Jellyfin 10.11 or newer reports free space. A file that replaced another, such as an upgrade from Radarr or Sonarr,
counts only by what it is bigger. And what that says about the server's own settings: transcodes that never
use hardware while transcoding is common, or a library scan that runs a quarter of the time. FinStats never says how many
streams your server could take: it cannot know, so it shows what it has seen.

## Is that really them?

<img src="../../assets/screenshots/security.png" alt="Security page: a world map with a dot for every place people watch from, home in green, a live stream pulsing, a dashed line for an impossible trip from London to New York, and the alerts underneath" width="100%">

The **Security** page puts every play and sign-in on a world map: home is one dot, places away from
home another colour, streams running right now pulse, and failed sign-ins from outside show up in red.
When an account is somewhere it cannot be (home at eight, another continent twenty minutes later, or
two places at once), FinStats raises an *impossible travel* alert with both sightings, the distance and
the speed it would have taken; the first time someone shows up in a new country is flagged too. Mark a
VPN or a holiday as fine and it stays quiet. Addresses are looked up in a database file on your own
machine and the map is drawn by FinStats itself, so no address or coordinate is sent anywhere.

## What is coming in

<img src="../../assets/screenshots/pipeline.png" alt="Pipeline page: requests from Seerr with how long each took and whether it was watched, the upcoming calendar, and the live download list" width="100%">

FinStats can also watch the rest of your setup, read-only: **Sonarr**, **Radarr** and **Seerr**, several of a kind if you
have them. Your download client needs no setup of its own: Sonarr and Radarr already talk to it, and FinStats reads what
they know. The **Pipeline** page then answers the questions statistics alone cannot:

- **Was it worth getting?** Every request with who asked, how long it took to arrive, and whether they ever watched it,
  plus the list nobody likes to see: what arrived weeks ago and has never been played.
- **What is coming?** A calendar of new episodes and film releases, marked with who is actually watching that show, so a
  Friday episode of something three people follow stands out from one nobody has touched in a year. **Export .ics**
  saves the list as you filtered it, to import into a calendar app once; a calendar key keeps one current instead.
- **What is arriving right now?** The live queue with progress, speed and what went wrong on import, plus what came in
  over the last week, month or year, by indexer, quality and download client.

Your own requests are yours to see; other people's need a permission, and the download queue another. API keys are stored
in FinStats' own database, are never shown again, and are never part of a backup.

## Every play, down to the pause button

<img align="right" src="../../assets/screenshots/timeline.png" alt="Play details with a timeline: started, paused, resumed, subtitles switched, skipped ahead, stopped" width="46%">

Other tools store one line per play. FinStats records what happened *during* it: every pause and
resume, every skip, audio and subtitle switches, the moment a direct play turned into a transcode,
where playback picked up and where it stopped.

Alongside the usual details: device, app version, IP address and whether it was on your network,
video and audio format, bitrate, time watched versus time paused.

Every film and show lists its cast and crew, and every actor and director has a page of their own:
what they are in on your server, and how much of it has been watched.

Renamed a file? Jellyfin treats it as a new item and orphans its history. FinStats notices and
re-attaches the old plays to the new entry, when it can tell which one that is without guessing: a track
only on the same album by the same artist, since half the albums there are have an "Intro".
If a whole library drops out of Jellyfin's list for a while, its plays wait two days before they move to
another library's copy of the same title (Movies beside Movies 4K), so a library that comes back keeps its own.

## Who watches together
When two or more people press play on the same thing at the same time, or finish it together at the same place (SyncPlay
with somebody who joined late), FinStats notices: which
groups watch together, what they watch, and how many hours they have spent doing it. It shows on
the dashboard, on each profile ("most often with"), and as a small mark on every shared play. The
**Together** page has the whole of it: who watches with whom, hours in company against hours alone
over time, each person's share, and the recent evenings. An evening of three counts for each of its pairs.

## Use it from outside
Everything the pages know, a script can ask. Make a key under **Settings → API and MCP** and send it as a header:

```sh
curl -H "Authorization: Bearer fs_…" https://finstats.example/api/stats/overview?days=30
```

You choose what a key may do, one permission at a time, whether it sees everybody or only you, where it may be used from
and for how long. It never sees more than you may yourself, dies when your access does, and is shown once. Make one from
the *Calendar* template and your phone can subscribe to **what is coming**: every episode and film Sonarr
and Radarr expect, as a calendar you carry with you, without that key opening anything else. And every change
made in FinStats (a sign-in, a setting, a key, a backup, an import) is on record under **Server → Audit**,
with who did it and from where.

## Ask an AI assistant
FinStats is an MCP server, so Claude and other assistants can look things up in it and answer in your words: how much
you watched in March, how far you are in a show, why the living room TV transcodes. You give the assistant a key made
for it, which says what it may see and do; until then nothing is answered, and FinStats itself sends nothing to any AI
service. [Setting it up](mcp.md) takes a minute.

## Where you are in every show
Your profile shows each series as a bar with one segment per episode: seen, started, or not yet.
Only episodes that are actually on your server count, so an announced season does not spoil a
finished show. Watched something while nothing was recording? Jellyfin's own played marks fill the
gap, and you can mark episodes, seasons or whole shows as seen yourself. Alongside it: your longest
and current day streak.

<br clear="right">

## A watchlist of your own
Put a film or a show on your watchlist from its page (an episode's page offers its show), from Upcoming, from Recently added or from search,
even one that is not on your server yet, straight from what Sonarr or Radarr is waiting for. Every entry
says where it stands now: on the server, 5 of 26 episodes, requested, coming up Friday, or watched. When
something you were waiting for arrives, FinStats can tell you. Nobody else sees your list, an administrator
included, and nothing is written to Jellyfin, Seerr, Sonarr or Radarr.

## Something to watch next
**For you** (under You in the menu) picks films and shows from your own library for each person, from what they watched,
how far they got and what they said about it: the genres, people, studios, tags, decades and franchises they come back to.
Films and shows are two lists. A new draw each time, or the best matches in order; a genre to narrow it; like and dislike;
and **Do not recommend** for a title or a whole genre, said first with what it would hide, and undone in one press. Press a
match to see why it is one: which of the things you watched it shares, and with how many. Nobody else sees your picks.

The **FinStats Recommendations** plugin for Jellyfin puts the same picks on Jellyfin's home screen in the web app, each
person's own and in their own language: picked for you, new, newest, trending (from TMDB or Seerr), favourite genres,
next in a franchise and seasons of your own, such as Christmas. Its key in FinStats needs only *Jellyfin plugin: Edit*
over everybody's data. Jellyfin's own rows stay as they are, and every other app is unchanged.

## Your year in review

<img src="../../assets/screenshots/recap.png" alt="Recap: Your 2025, replayed. The top posters fanned out beside the headline, above a waveform of the year with one bar per week" width="100%">

A personal recap for every user, in the spirit of Spotify Wrapped: hours watched, top shows, movies,
music and genres, the actors and directors you spent the most time with, and a viewing
personality: night owl, weekend warrior, binge watcher and more. See the whole year as a calendar
of days, find out which weekday took the crown, and collect the records worth bragging about:
biggest binge, longest daily streak, most rewatched title, the oldest film you watched. Since 2.0 it
also tells you who you watched with, which shows you finished (and which you left for later), what you
asked for through Seerr and what came of it, and how the year compares with the one before.

**Share it as a story.** Every chapter is also a 1080×1920 card, the shape phone stories use: save one,
or all of them as a ZIP. A card never names anybody else: the people you watched with are named in
the app and nowhere that leaves it. Publish your year on your public profile and anyone with the link
sees the same cards. In December, when the year is ready, FinStats can tell you so.

**Play your year.** Since 2.4.0 the recap also plays as a story you watch full screen, one idea at a time,
over a moving backdrop: the first thing you watched, the hours counting up, your biggest month, how old
your titles are, your viewing personality on a spinning cube, a countdown of your top shows that dives
into a wall of your posters, a stack of films to flip through, your top actors as trading cards out of a
foil pack you slide to tear open, the shows you discovered, your records, a time machine through the
years before, and a card to save at the end. Your show, film and actor of the year stay dark until they
are told, and nothing moves on until you do. Under it play the titles' own theme songs, where Jellyfin
has them (they come through FinStats, from your own server), and a quiet score where it has none.
The volume is in the corner, and your browser remembers it. It fits every phone, upright or held sideways: sideways,
the picture stands beside the words, as it does on a computer.

Each person sees only their own. Administrators can open another person's recap, and the whole server's
year (titles and totals, nobody ranked or named); nobody else can, whatever permissions they hold.

## Share it, if you want to

A person can publish part of their profile at a link that opens without an account (totals and top
titles, streaks and when they watch, the year, the last few plays), and every link comes with a card
that chat apps show when it is pasted. It is off until an administrator allows it, each part is off
until its owner turns it on, and nothing on it is newer than a day, so a published page never says
who is watching right now. Devices, addresses, apps and file paths are never published, whatever is
switched on. The link is random, and resetting it is how you take back one already sent.

