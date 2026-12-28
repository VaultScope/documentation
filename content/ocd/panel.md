---
related: game-servers/game-servers, ocd/overview, storage/sftp-storage
ref: OCD Panel | https://ocd.vaultscope.de
---

# OCD Panel and SFTP access

The dashboard covers daily work: logs, console, files, backups, schedules and settings. The OCD Panel at `ocd.vaultscope.de` runs behind it and has a few more tools.

| Task | Where |
|---|---|
| Order, cancel, invoices, domains | Dashboard |
| Start, stop, restart, reinstall | Dashboard or panel |
| Console, files, backups, schedules | Dashboard or panel |
| Common settings of an app or game | Dashboard under **Settings** |
| All startup variables | Panel under **Startup** |
| Lock a backup so that it is not replaced | Panel under **Backups** |
| Services somebody [shared with you](../account/sharing.md) | Panel |
| Large uploads over 20 MB | [SFTP](#files-over-sftp) |
| Password, username, email, two-factor authentication | Dashboard only |

## Sign in

Select **More → Open in OCD panel** on the page of an app or game server, or choose **Sign in with VaultScope** on the panel's login page. Your panel account is created automatically; there is no separate registration. Your email address must be confirmed, and your VaultScope two-factor code applies.

Username, email and password always match your VaultScope account. Change them in the dashboard; the panel follows within seconds.

## Files over SFTP

Use SFTP for large files and whole folders.

| Setting | Value |
|---|---|
| Host | `fsn1.ocd.vaultscope.de` |
| Port | `2022` |
| Username | `your-username.server-id`, shown under **Settings → SFTP Details** in the panel |
| Password | Your SFTP password: set it under [Account → Security](https://vaultscope.de/dashboard/profile/mfa) |

```bash
sftp -P 2022 alex.1a2b3c4d@fsn1.ocd.vaultscope.de
```

FileZilla, WinSCP and other SFTP clients work with the same values. This is a different login from [SFTP storage](../storage/sftp-storage.md).

> Stop the server before replacing a world or modpack, otherwise it may overwrite your files when it saves.

## Startup

**Startup** lists every variable of the service, including those the dashboard leaves out. Restart after a change.
