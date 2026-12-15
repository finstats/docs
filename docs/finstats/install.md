# Get started

You need Docker and a Jellyfin server (10.9 or newer).

```sh
docker run -d --name finstats --restart unless-stopped \
  -p 8080:8080 \
  -e TZ=Europe/London \
  -v "$PWD/data:/data" \
  ghcr.io/finstats/finstats:latest
```

??? example "Prefer Docker Compose?"

    ```yaml
    services:
      finstats:
        image: ghcr.io/finstats/finstats:latest
        container_name: finstats
        restart: unless-stopped
        ports:
          - "8080:8080"
        environment:
          TZ: Europe/London   # your timezone
        volumes:
          - ./data:/data
    ```

The image is published for 64-bit Intel/AMD and ARM machines (a Raspberry Pi 4 or 5 works) at
[`ghcr.io/finstats/finstats`](https://github.com/finstats/finstats/pkgs/container/finstats). The part after the colon
says which FinStats you get, and when it changes:

| Tag | What you get |
|---|---|
| `:latest` | The newest release. |
| `:2.4.1` | That release and no other: you choose when to upgrade. |
| `:2.4` | The newest 2.4 release: fixes, and nothing else new. |
| `:2` | The newest 2.x release. |
| `:dev` | The next version while it is being made, for trying it out. What it brings so far is on GitHub as a pre-release named after it, such as `2.5.0-dev`. |
| `:edge` | What is on the project's `main` branch: the latest release and anything merged after it. |

`:dev` and `:edge` may be rough. Moving from either back to a release older than it is a step back, and a database does
not go back by itself: read [going back](updating.md#going-back-to-an-older-version) first.

!!! warning "Do not rely on `:dev`"
    The `dev` branch may be rebased while a version is being made, so `:dev` can change, or lose something it had, from
    one day to the next. Use a release on the server you depend on.

Then open **http://your-server:8080** and:

1. Enter the setup code. Until it is set up, FinStats writes a one-time code to its log each time it starts, at the
   end of the line that says where it is listening (`Setup code: ABCD-EFGH`); `docker logs finstats` shows it. The code
   proves that whoever finishes setup can read the container's log, and not merely reach the port.
2. Enter your Jellyfin address and test the connection.
3. Sign in with a Jellyfin administrator account.

That's it. FinStats starts watching immediately and fills in your library in the background. The `data` folder is
created for you; FinStats makes it its own, closed to every other user of the machine, and then runs as an ordinary,
unprivileged user (1000:1000, or whatever you set with `PUID` and `PGID`). Set `TZ` to your own timezone so "today" and
"evening" mean what you expect.

!!! tip "Inside a container, `localhost` is the container itself"
    Use your server's address (for example `http://192.168.1.10:8096`) or the Jellyfin container's name.

## Next

- Coming from Jellystat, Streamystats or Tautulli? [Bring your history](imports/index.md).
- Everything works out of the box; [Settings](settings.md) says what you can tune.
- Behind a reverse proxy, set `FINSTATS_TRUST_PROXY` to the proxy's address, and give FinStats a hostname of its own
  on https ([questions](faq.md#can-i-put-it-behind-a-reverse-proxy)).
