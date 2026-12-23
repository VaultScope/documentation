---
related: apps/mobile, api/keys
ref: Dashboard: API keys | https://vaultscope.de/dashboard/api
icon: discord
---

# Discord bot (Vi)

Vi answers questions in Discord and can show and control your own services. It replies in English or German, following your Discord language.

## Commands for everyone

| Command | Shows |
|---|---|
| `/docs` | Search this documentation |
| `/products`, `/pricing` | Products and prices |
| `/apps`, `/games` | OCD apps and game server types |
| `/status` | Platform status |
| `/blog` | Blog posts |
| `/help` | Command overview |

## Commands for your account

| Command | Does | Key permission |
|---|---|---|
| `/connect` | Connect your API key | — |
| `/permissions` | Show what the connected key may do | any key |
| `/services` | List services; start, stop, restart, kill | `services:read`, `services:power` |
| `/invoices` | List invoices | `billing:read` |
| `/disconnect` | Remove the stored key | — |

Replies to these commands are visible only to you. Vi cannot order anything or open tickets.

## Connect your account

1. [Create an API key](../api/keys.md#create-a-key) with only the permissions you want Vi to have, on the **api** channel.
2. Run `/connect` and paste the key into the dialog. Never post a key in a chat message.

Vi stores the key encrypted and bound to your Discord user. If the API rejects it (revoked or expired), Vi deletes it. To cut off access at any time, revoke the key in the dashboard or run `/disconnect`.

## Linked roles

Linking your Discord account under **Dashboard → Account → Preferences** is separate from `/connect`; it is used for server roles such as verified customer.
