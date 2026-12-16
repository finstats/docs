# Updating and moving

## Updating

```sh
docker pull ghcr.io/finstats/finstats:latest
docker rm -f finstats
# …then the same `docker run` as in Get started. With Compose: docker compose pull && docker compose up -d
```

See [Get started](install.md) for that command. Your data lives in the `data` folder and upgrades itself on start-up; FinStats also keeps its own weekly
backups there. After an update, the **Patch notes** tab shows a dot until you have read what changed. Where the list of versions
does not fit beside the notes, on a phone or in a narrow window, a bar stays at the top instead: it names the version you
are reading, its arrows go to the newer and the older one, and a tap on it lists them all. The same
notes are on the [releases page](https://github.com/finstats/finstats/releases) and in [CHANGELOG.md](https://github.com/finstats/finstats/blob/main/CHANGELOG.md).

Before a newer version changes anything in your database, it copies the whole of it to `data/pre-update-backups/`, as
`finstats-<the version before>-<date>-<time>.db` (the newest three are kept). It needs about as much free space as the
database itself; without it, an update that has to change the database does not start, and nothing is touched. An update
that fails and is restarted over and over keeps the copy from before it. On a disk that can share data between two files
(Btrfs, XFS) the copy takes no time and no room.

### While the database is updated

Most updates change nothing in the database, or so little that you never notice. One that changes its structure can
take longer, and from 2.5.0 FinStats shows it: whichever page you open says that the database is being updated, step by
step, how far it is and about how long is left, and opens the page you asked for by itself when it is done. Nobody is
signed out, and nothing needs pressing.

**2.5.0 is such an update.** Its first start moves every play, title and account to a new, future-proof structure,
once. How long depends on how much history there is and on the disk:

| History | On a fast disk (NVMe) |
|---|---|
| a few thousand plays, a library of 30,000 titles | about three seconds |
| 400,000 plays | five to eight seconds |
| 4 million plays (a 5 GB database) | about a minute |

These were measured on an NVMe disk; a hard disk takes longer. Let it finish: the screen keeps counting, and the
container stays healthy to Docker while it runs.

- **It is all or nothing.** The update happens in one piece. Stopped half way (a restart, a power cut), the database is
  exactly as the old version left it, and the next start does it again from the beginning.
- **It needs room.** Besides the copy above, free space of about the size of the database and a tenth more (at least
  256 MB) while it runs; it is given back when it is done. FinStats checks before it touches anything and, when there
  is less, says how much it wants and how much there is. Make room and press **Try again**, or restart.
- **When it stops**, the screen stays up and says so, with what went wrong to an administrator who was signed in, and
  the same in the log (`docker logs finstats`). Nothing has been changed; the old version still starts on the database
  (see below), and the copy from before the update is in `data/pre-update-backups/`.
- A backup made by 2.5.0 or newer cannot be restored by an older FinStats. An older backup restores into 2.5.0 as ever.

## Going back to an older version

Updates only go forward. The database remembers the newest version that has opened it, and an older FinStats, even one
patch release older, refuses to start on it rather than risk your history. Nothing is changed when it does, and the
message in the log says how to get going again. There are two ways back.

**With the copy from before the update.** Everything is as it was then; what was played since is not in it. Stop
FinStats, put the copy in place of the database, and start the version it is named after:

```sh
docker rm -f finstats
sudo ls data/pre-update-backups                 # find the copy to go back to
sudo sh -c 'cd data && mkdir set-aside && mv finstats.db* set-aside/ \
  && cp -p pre-update-backups/finstats-2.3.3-20260101-120000.db finstats.db'
# …then the same `docker run` as in Get started, with ghcr.io/finstats/finstats:2.3.3
```

The newer database waits in `data/set-aside` until you are sure and delete it. `finstats.db-wal` and `finstats.db-shm`
go there with it when they exist, as the command does: they belong to the newer one.

**With a backup.** Start the older version on an empty data folder, set it up, and restore one of the files from the old
folder's `backups/` on its **Settings → Backups** page, or with `finstats restore <file> --with-settings` (below).

## Moving FinStats to another machine

Download a backup under **Settings → Backups**, set up the new FinStats, and restore the file on its
**Settings → Backups** page. Restoring merges, so nothing is lost if the new
instance has already been collecting. The library is read from Jellyfin again by itself. With *Also restore settings and
permissions* ticked, the settings and permissions come back too, and they never open the new FinStats wider than it already is: who
may sign in, everyone's permissions and public profiles become what both allow, and nobody gains a permission they do
not have on both.

From the command line, copy the file into the data folder (it belongs to `PUID`, 1000 unless you changed it, and is
closed to everyone else, so copy it as that user or with `sudo` and give it to them) and run the restore as that user,
since FinStats will not run as root over its own data:

```sh
sudo install -o 1000 -g 1000 -m 600 finstats-backup-20260101-120000.jsonl.gz data/
docker exec -u 1000 finstats finstats restore /data/finstats-backup-20260101-120000.jsonl.gz
```

That brings back the history only, as the page does with that box unticked; add `--with-settings` for the settings and
permissions too. `docker exec -u 1000 finstats finstats backup` writes a backup into `data/backups` the same way.

