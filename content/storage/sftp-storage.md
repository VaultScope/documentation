---
related: ocd/backups, servers/backups, account/ssh-keys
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
| Username and password | On the page of your [storage](https://vaultscope.de/dashboard/sftp), under **Connect** |

Always set port 2022; clients default to 22 and then time out. Plain FTP and SCP are not offered. **Connect** also has ready commands for rclone, SSHFS and `sftp` with your user name filled in.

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
| User and password | From **Connect** |
:::

FileZilla, WinSCP and Cyberduck work with the values above. rsync over SSH may not work because the server offers SFTP only; use rclone to sync.

## In the browser

Select **Open files** on the page of your storage, or sign in at [sftp.vaultscope.de/web/client](https://sftp.vaultscope.de/web/client) with the same username and password. There you upload, download, rename and delete files.

## Share a file or folder

1. Go to **Files** on the page of your storage and select the link button next to a file or folder.
2. Choose when the link expires: after some days, or never.
3. Create the link. It is copied and you can paste it anywhere.

Anyone with the link can open the file without an account. Videos and images play right in chats such as Discord. A folder is downloaded as a ZIP file, including what you add later.

The list below the files shows all links and how often each was opened. Delete a link to end access; the file stays.

## Sign in without a password

Add an [SSH key](../account/ssh-keys.md) under **Settings → SSH keys**. This is the better choice for scripts and nightly backups. If you use a new password instead, **Reset password** changes it at once and closes open connections.

## Automated backups

For apps, game servers and Linux servers from us, you don't need a script: turn on [copies of app backups](../ocd/backups.md#keep-a-second-copy) or the [nightly server backup](../servers/backups.md#nightly-backup-to-your-storage). For any other machine, use rclone:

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

FTHR uploads game clips automatically. Under **Connect**, choose **FTHR** and select **Copy** to get ready settings.

> The copied text contains your SFTP password in plain text. Paste it only into FTHR and clear your clipboard afterwards.
