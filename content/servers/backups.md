---
related: storage/sftp-storage, servers/cloud-vps, account/alerts
ref: restic documentation | https://restic.readthedocs.io/
---

# Server backups and snapshots

We do not back up your servers for you. These two tools make it easy to do it yourself.

| | Snapshot | Nightly backup |
|---|---|---|
| For | Cloud VPS | Cloud VPS and dedicated servers with Linux |
| Contains | The entire drive | All files |
| Good for | Undoing a change, for example an upgrade | Single files, and the loss of the whole server |
| Stored | With the server | Encrypted, in your [SFTP storage](../storage/sftp-storage.md) |
| Stays if the server is deleted | No | Yes |

## Create a snapshot

1. Open the VPS and go to **Backups**.
2. Enter a name if you like and select **Create snapshot**. The server keeps running.

There are 2 slots. If all are used, delete a snapshot first.

> If you run a database, stop it or the server first. Data held only in memory is not on the drive.

**Restore** puts the entire drive back to that moment. Everything that changed since is lost, including changed passwords.

## Nightly backup to your storage

You need SFTP storage in the same account and a Linux server with systemd.

1. Open the server, go to **Backups** and select **Set up**.
2. Choose the storage and select **Show command**.
3. Run the command as root on the server. It works once, within one hour, and installs [restic](https://restic.net).

The first backup starts right away; later ones run every night after 02:00. Only what has changed is sent. 7 daily, 4 weekly and 3 monthly backups are kept.

> Write down the **backup password** shown on the page and keep it outside VaultScope. The backups can only be read with it, and you may need it when the server or the dashboard is not available.

The server gets its own SSH key for the storage and can read and change everything in it. If that is too much, use a separate storage for backups.

### What is left out

Temporary files, caches, `/mnt`, `/media` and the image layers of Docker are skipped; Docker volumes are included. Add your own paths to `/etc/vaultscope-backup/exclude`, one per line.

Databases are saved as files while they run, which can be inconsistent. Write a dump every night before 02:00 and it is included.

### Restore files

On the server, as root:

```bash
/etc/vaultscope-backup/restic snapshots
/etc/vaultscope-backup/restic restore latest --target /root/restored --include /etc/nginx
```

On another machine, install restic and use the storage's address, the backup password and the folder shown on the page.

### If a backup fails

The page shows when the last backup worked. The reason is in the log on the server:

```bash
journalctl -u vaultscope-backup
```

An [alert](../account/alerts.md) tells you when a backup fails. Restore a few files once a month to be sure.
