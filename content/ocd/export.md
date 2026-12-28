---
related: ocd/backups, ocd/databases, servers/dedicated
ref: Move your apps | https://vaultscope.de/dashboard/move
ref: Docker Compose documentation | https://docs.docker.com/compose/
---

# Move your apps to your own server

Take one app, a group or everything with you, including data. The apps run on your server in the same containers, with the same settings.

## What you need

- A Linux server with root access, from us or from elsewhere, with `curl`, `tar` and enough free space in `/opt`. Docker is installed if it is missing.
- A dump of every database created under **Settings → Databases**. These are not moved; see [Back up a database](databases.md#back-up-a-database).

## Move

1. Open [Move to your own server](https://vaultscope.de/dashboard/move), or select it under **More** on an app's page.
2. Choose the apps and game servers.
3. Decide whether to **Keep them running here as well**. Otherwise they stay stopped here, so that nothing runs twice.
4. Select **Show command** and run it as root on your server. It works once and is valid for one hour.
5. Follow the progress in the dashboard. Each app is stopped here while its data is copied.

If something goes wrong, the apps start again here and nothing is left on your server.

## After the move

- Everything is in one folder on your server, with a `compose.yml` that Docker Compose understands. The dashboard shows where. The file contains passwords.
- Apps are reached under your server's IP address and the same ports. Addresses ending in `vaultscope.dev` stay here, so point your own domain to the new server and set up HTTPS there.
- Updates and backups are now up to you.
- Check that everything works, then [cancel](../account/billing.md#cancelling-a-service) the apps here. You pay for them until you do.

## Only the files

**Only the files** downloads the Docker Compose files, so that you can set everything up yourself. Your data is not in there: [download a backup](backups.md#download-a-backup) of each app, too.

> The files contain the passwords and API keys you set. Store them like a secret.

Through the API, exporting needs the `ocd:manage` permission.
