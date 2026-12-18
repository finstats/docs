# Questions

## Does it slow Jellyfin down?
No. It asks Jellyfin one small question every few seconds and reads your library only after
Jellyfin has finished its own scan.

## Where is my data, and how do I back it up?
FinStats backs itself up every week into `data/backups` and keeps the newest five; download them under
**Settings → Backups**, where you can also restore one into a new install. A backup has your whole history,
settings and permissions, but never your Jellyfin API key. The database itself is the single file `data/finstats.db`.

## Can I put it behind a reverse proxy?
Yes. Forward to port 8080 and set `FINSTATS_TRUST_PROXY=1`. Sign-in cookies are marked secure
automatically when the proxy reports HTTPS.

## How do I start over?
Stop the container, delete the `data` folder, start it again. To clean up fully, also remove the
`finstats` API key in Jellyfin (Dashboard → API Keys).

## Is it safe to expose to the internet?
It is built for it (Jellyfin-backed sign-in, rate limiting, hashed sessions, a strict content
security policy), but like anything self-hosted, a reverse proxy with HTTPS is strongly
recommended. [Security details →](security.md)
