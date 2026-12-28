---
related: apps/mobile, api/connected-apps, account/alerts
ref: Our Discord server | https://discord.gg/aP64jMRbeh
ref: Dashboard: connected apps | https://vaultscope.de/dashboard/api
icon: discord
---

# Discord bot (Vi)

Vi answers questions in Discord and can show and control your own services. It replies in English or German, following your Discord language.

## Commands for everyone

| Command | Shows |
|---|---|
| `/docs`, `/kb` | Search this documentation or the knowledge base |
| `/products`, `/pricing` | Products and prices |
| `/apps`, `/games` | OCD apps and game server types |
| `/status` | Platform status |
| `/blog` | Blog posts |
| `/help` | Command overview |

## Commands for your account

| Command | Does | Permission |
|---|---|---|
| `/connect` | Connect your VaultScope account | — |
| `/permissions` | Show what Vi may do | any |
| `/services` | List services; start, stop, restart, kill | `services:read`, `services:power` |
| `/invoices` | List invoices | `billing:read` |
| `/disconnect` | End the connection | — |

Replies to these commands are visible only to you. Vi cannot order anything or open tickets.

## Connect your account

1. Type `/connect` on our Discord server. Vi answers with a link that only you can see. It is valid for ten minutes.
2. Open it and sign in. The dashboard shows which Discord account is asking.
3. Choose what Vi may do and until when, and allow it. Vi replies in Discord a few seconds later.

> Only allow the request if you typed `/connect` yourself just now.

You can also enter an [API key](../api/keys.md#create-a-key) of your own that works with the REST API. Enter it only in Vi's private form, never in a chat message.

Vi stores its key encrypted and bound to your Discord user.

## End the connection

Run `/disconnect`, or revoke Vi under [API keys → Connected apps](https://vaultscope.de/dashboard/api). A key you made yourself keeps working after `/disconnect` until you delete it in the dashboard.

## Roles on our Discord server

Link your Discord account under [Account → Details](https://vaultscope.de/dashboard/profile). You get the customer role once a service is running, usually within ten minutes. This is separate from `/connect` and gives Vi no access.

With a linked account you can also receive [alerts](../account/alerts.md) as direct messages.
