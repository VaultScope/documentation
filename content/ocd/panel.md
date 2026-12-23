---
related: game-servers/game-servers, ocd/overview, storage/sftp-storage
ref: OCD Panel | https://ocd.vaultscope.de
---

# OCD Panel: console, files and SFTP

The OCD Panel at `ocd.vaultscope.de` adds hands-on tools for OCD apps and game servers: a live console, a file manager, SFTP access, scheduled tasks and startup settings.

| Task | Where |
|---|---|
| Order, upgrade, cancel, invoices | Dashboard |
| Start, stop, restart, reinstall | Dashboard or OCD Panel |
| Domains and HTTPS | Dashboard |
| Console commands and live output | OCD Panel |
| Upload, edit and download files | OCD Panel or SFTP |
| Scheduled restarts and commands | OCD Panel |
| Password, username, email, 2FA | Dashboard only |

## Sign in

Open the app or game server in the dashboard and select **View in OCD**, or choose **Sign in with VaultScope** on the panel's login page. Your panel account is created automatically; there is no separate registration. Your email address must be confirmed, and your VaultScope 2FA code applies.

Username, email and password always match your VaultScope account. Change them in the dashboard; the panel follows within seconds.

## Files over SFTP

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

## Console, files and schedules

- **Console**: live output; type commands such as `say`, `op` or `whitelist add` and press Enter.
- **Files**: browse, edit text files, upload, compress and extract archives.
- **Schedules**: run restarts or console commands on a timetable, for example a nightly restart at 05:00.
- **Startup**: the settings you chose when ordering (version, modpack, server name). Restart after changing them.

> Stop the server before replacing a world or modpack, otherwise it may overwrite your files when it saves.
