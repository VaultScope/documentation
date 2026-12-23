---
related: ocd/databases, servers/dedicated, help/troubleshooting
ref: Your storage | https://vaultscope.de/dashboard/sftp
ref: rclone SFTP documentation | https://rclone.org/sftp/
---

# SFTP storage

## Connection details

| Setting | Value |
|---|---|
| Host | `sftp.vaultscope.de` |
| Port | `2022` |
| Protocol | SFTP |
| Username and password | On your storage card under [Dashboard → SFTP](https://vaultscope.de/dashboard/sftp) |

Always set port 2022; clients default to 22 and then time out. Plain FTP and SCP are not offered. **Copy CLI** on the storage card copies a ready `sftp` command.

## Connect

::: tabs
== Terminal
```bash
sftp -P 2022 USER@sftp.vaultscope.de
```

== rclone
```bash
rclone config create vaultscope sftp \
  host=sftp.vaultscope.de port=2022 user=USER \
  pass="$(rclone obscure 'YOUR_PASSWORD')"
rclone lsd vaultscope:
```

== SSHFS
```bash
mkdir -p ~/vaultscope
sshfs -p 2022 USER@sftp.vaultscope.de:/ ~/vaultscope
fusermount -u ~/vaultscope   # unmount
```

== Desktop client
| Setting | Value |
|---|---|
| Protocol | SFTP |
| Host | `sftp.vaultscope.de` |
| Port | `2022` |
| User and password | From your storage card |
:::

FileZilla, WinSCP and Cyberduck work with the values above. rsync over SSH may not work because the server offers SFTP only; use rclone to sync.

## In the browser

Sign in at [sftp.vaultscope.de/web/client](https://sftp.vaultscope.de/web/client) with the same username and password to upload, download, rename and delete files.

## Automated backups

```bash
rclone sync ./backups vaultscope:backups --progress   # copy
rclone check ./backups vaultscope:backups             # verify: 0 differences
```

`rclone sync` makes the remote match the local folder, including deletions. Use `rclone copy` if files deleted locally should stay in the backup.

Run it every night, as the user who owns the rclone configuration:

::: tabs
== cron
```bash
15 3 * * * rclone sync /srv/backups vaultscope:backups --log-file /var/log/rclone-backup.log
```

== systemd timer
```ini
# /etc/systemd/system/vs-backup.service
[Service]
Type=oneshot
ExecStart=/usr/bin/rclone sync /srv/backups vaultscope:backups

# /etc/systemd/system/vs-backup.timer
[Timer]
OnCalendar=*-*-* 03:15
Persistent=true
[Install]
WantedBy=timers.target
```

Enable it with `systemctl enable --now vs-backup.timer`.
:::

## Restore

```bash
rclone copy vaultscope:backups/FOLDER ./restore --progress
```

A backup you have never restored is a guess: restore one folder to a test directory once a month.

## FTHR preset

FTHR uploads game clips automatically. On the storage card select **CONFIGURATIONS → FTHR** to copy a ready configuration.

> The copied text contains your SFTP password in plain text. Paste it only into FTHR and clear your clipboard afterwards.
