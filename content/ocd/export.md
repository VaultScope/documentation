---
related: ocd/overview, ocd/databases, api/tutorials
ref: Docker Compose documentation | https://docs.docker.com/compose/
---

# Export and move your apps

You can take one app, a group or everything with you as a portable Docker Compose bundle. Nothing is copied or moved for you: you download the bundle and run it on your own Linux server.

## The bundle

```text
docker-compose.yml   # services, images, ports, volumes
.env                 # your variables, including secrets
restore.sh           # starts the stack on a new host
README.md
```

The bundle does **not** contain your data. Back up each volume, put the archives (`.tar.zst`) into `./volumes`, then run on the new host:

```bash
chmod +x restore.sh
sudo ./restore.sh
```

`restore.sh` installs Docker from get.docker.com if it is missing and copies the files to `/opt/vaultscope-ocd/`.

> The `.env` file contains the passwords and API keys you set. Store the bundle like a secret.

## Not available yet

Moving an app directly to another server over SSH, and automatic checks of your own server, are not available yet. A server you register under **My Nodes** stays unverified.

Exporting through the API needs the `ocd:manage` permission.
