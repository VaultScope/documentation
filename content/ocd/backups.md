---
related: ocd/automation, storage/sftp-storage, account/alerts
ref: Your apps and game servers | https://vaultscope.de/dashboard
---

# Back up apps and game servers

Backups are included in the price of every OCD app and game server. Each one contains all files of the service.

## Turn on nightly backups

Open the service, go to **Backups** and turn on **Back up every night**. The backup runs between 02:00 and 05:00, German time. Once all slots are used, it replaces the oldest unlocked backup.

New services do not have this turned on.

## Create a backup now

Under **Backups**, enter a name if you like and select **Back up now**. The service keeps running and you can leave the page. If all slots are used, delete a backup first.

> A game server that is running can still be writing its world. For a backup you rely on, stop the server first, or run `save-all flush` in a Minecraft console.

## Download a backup

Select the download button next to the backup. You get a `.tar.gz` archive with all files.

## Restore a backup

1. Select the restore button next to the backup.
2. Decide whether to **Delete all current files first**. If you don't, files that are not in the backup stay.
3. Confirm. The service stops, its files are restored, and it starts again if it was running.

Everything that changed in these files since the backup is lost. Create a new backup first if you are not sure.

## Keep a second copy

Backups are deleted together with the service. With [SFTP storage](../storage/sftp-storage.md), copies stay:

- **Copy new backups to your SFTP storage** copies every new backup from now on and keeps only the newest automatic copies.
- The copy button next to a backup copies that one. It stays until you delete it.

If a copy does not fit, the list says that the storage is full. An [alert](../account/alerts.md) tells you by message.

## What is not included

Databases created under **Settings → Databases** are not part of a backup. [Save them with a dump](databases.md#back-up-a-database).

## Use the API

`POST /ocd/instances/{id}/backups` creates a backup. All endpoints are in the [reference](../api/reference-app-data.md).
