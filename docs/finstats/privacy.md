# Privacy

FinStats holds who watched what, when and from where. This is what it does with that, and what it never does.

- **Sign in with your Jellyfin account.** No new passwords, and FinStats never stores yours. With Jellyfin's Quick Connect
  you do not even type it here: FinStats shows a code and you approve it in Jellyfin.
- **Nothing is readable without an account** unless an administrator allows public profiles and a person
  publishes one, and then only what that person switched on, a day late and changing once a day, never a device,
  address or path.
- **You decide who sees what.** Let family and friends sign in if you like. By default they get
  their own statistics and recap and nothing else. From there you grant more, per person or for
  everyone: other people's activity, network details like IP addresses, the server pages, or
  managing FinStats itself. No permission opens other people's recaps or watchlists.
- **The library is what Jellyfin shows them.** Each person sees the libraries and titles their Jellyfin account
  may see, parental rating limits and tags included, and nothing Jellyfin keeps from them, in FinStats either.
- **Nothing about you leaves your network.** No telemetry, no accounts, no fonts or scripts loaded
  from the internet. Posters are fetched from your own Jellyfin. The one outside request FinStats
  makes by default is a plain "what is my IP" lookup, asked **once**, so that people watching at home
  through your public address are not counted as remote, and after that never again unless you press the
  button. It carries no information about you or your server, and one switch in Settings turns it off.
  **Settings → System → Outbound connections** lists every destination FinStats can reach and whether it is
  switched on, so the promise is one you can check rather than one you have to take. The Security map needs a geolocation database; downloading it is
  off until you ask for it, and addresses are always looked up on your own machine. Sonarr, Radarr and Seerr
  are reached at the addresses you enter; your download client is never contacted. TMDB, if you connect it for the
  recommendations, is asked one thing a few times a day: what is trending this week, the same question from every server,
  with nothing about you or your library in it. Of Jellyfin, FinStats asks one thing about a particular
  person: for somebody whose account Jellyfin limits by rating or tags, which titles Jellyfin lists for them (ids only),
  so that FinStats shows them no more than Jellyfin does.
- **Notifications go where you send them, and nowhere else.** FinStats can tell you when something happens
  (in a Discord or Slack channel, a Telegram chat, an e-mail, Pushover, Pushbullet, ntfy, Gotify, or a webhook of
  your own), and until you add a destination it sends nothing at all. Each destination is told only the kinds of event you tick for it, and IP addresses and coordinates stay
  out of the messages unless you switch them in for that one destination. Every destination is listed under
  **Outbound connections** with the rest.
- **An AI assistant reads FinStats only if you give it a key.** FinStats sends nothing to any AI service. An assistant you
  connect [over MCP](mcp.md) asks FinStats, and what it is answered goes to the company behind the assistant as part of your
  conversation. The key decides what that can be: your own data or everybody's, which parts of it, and for how long.
- **Read-only.** FinStats never changes anything on your Jellyfin server and never starts a library scan. The one
  exception is a job only an administrator can start, **Fetch missing portraits** (since 2.4.0), which asks Jellyfin to
  download pictures for people who have none. The services you connect (Sonarr, Radarr, Seerr, TMDB) are only ever read.

How FinStats protects these things in practice is the [security model](security.md).
