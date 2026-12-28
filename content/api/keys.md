---
related: api/quickstart, api/connected-apps, api/errors
ref: Dashboard: API keys | https://vaultscope.de/dashboard/api
---

# API keys and permissions

Programs that can sign in, such as Claude Code, Codex or Vi, do not need a key: [connect them](connected-apps.md) instead. Use a key for your own scripts and for everything else.

## Create a key

1. Open [API keys](https://vaultscope.de/dashboard/api) and select **New key**.
2. Name the key after where it will live, for example `grafana` or `backup-script`.
3. Pick a preset, or **Individual permissions**.
4. Limit it if you can: under **Access to**, choose **Selected services**; with **Ask me first**, deleting, cancelling, reinstalling, ordering and paying [need your approval](connected-apps.md#be-asked-first).
5. Set an expiry, and choose whether the key works with the REST API, MCP or both.
6. Copy the key. It starts with `vs_live_`, is shown once, and only a hash is stored.

If the key can delete something or cost money, you confirm with your password or a code. An account can have up to 25 active keys.

> A link can fill in this form for you. The page then shows a warning. Check the permissions, and do not create the key if you don't know where the link comes from.

## Store it safely

Keep keys in environment variables or a secret manager, never in source code or screenshots. Use one key per tool so you can revoke one without breaking the others.

## Rotate and revoke

1. Create a new key with the same permissions.
2. Put it where the old one was and check it with `GET /api-keys/self`.
3. Delete the old key. This takes effect on the next request.

If a key leaks, delete it at once and check your activity log for actions you did not take.

## Permissions

A request is allowed only if the key has the permission the endpoint needs; otherwise it gets `403`. Catalog data and `GET /api-keys/self` work with every key.

| Permission | Allows |
|---|---|
| `account:read` | Profile, activity log, notices, SSH keys, list of API keys |
| `services:read` | List services and read status, plan and network details. OCD variable values and Compose files are redacted unless the key also has `ocd:manage` |
| `services:power` | Start, stop, restart, force-kill |
| `services:manage` | Rename, reinstall, cancel, resume and delete services; snapshots, firewalls, reverse DNS and ISO images of servers; files and share links of a storage |
| `ocd:read` | Logs, usage, backups, groups, own nodes, database list, domains |
| `ocd:manage` | Variables, files, console commands, backups, schedules, updates, domains, groups, nodes, databases, export. Includes passwords stored in settings and files |
| `orders:ocd` | Order OCD apps only |
| `orders:create` | Order any product; dedicated server quotes |
| `billing:read` | Invoices, PDFs, billing overview |
| `billing:pay` | Start invoice payments, submit payments already confirmed in Stripe, manage the Domain Add-On. A key can never charge a card itself |
| `tickets:read` | List and read tickets |
| `tickets:write` | Open and answer tickets, upload attachments |

Permissions do not include each other: a key with `services:power` also needs `services:read` to list services.

## Presets

| Preset | Permissions |
|---|---|
| Read only | `account:read` `billing:read` `ocd:read` `services:read` `tickets:read` |
| Control services | `ocd:manage` `ocd:read` `services:power` `services:read` |
| Order apps | `ocd:read` `orders:ocd` `services:read` |
| Manage tickets | `services:read` `tickets:read` `tickets:write` |
| Everything | every permission |

No preset gives access to the passwords of your account, servers or storage.

## Which permissions for which job

| You want | Permissions | Channels |
|---|---|---|
| An assistant that can order OCD apps and nothing else | `orders:ocd` | mcp |
| A pipeline that restarts an app after changing its configuration | `ocd:manage` `services:power` | api |
| A dashboard for invoices and service status | `billing:read` `services:read` | api |
| An assistant that reads logs and files tickets | `ocd:read` `services:read` `tickets:write` | mcp |

## Channels

| Key channels | Direct REST call | Hosted MCP server |
|---|---|---|
| api, mcp | works | works |
| api | works | refused |
| mcp | refused | works |

An MCP-only key is useless if it leaks from an assistant's configuration into a script. If you run the MCP server yourself, it calls the API directly, so the key needs the `api` channel.

## Older keys

Keys created before single permissions carry a bundle and keep working, on both channels:

| Bundle | Equals |
|---|---|
| `read` | `account:read`, `services:read`, `ocd:read`, `billing:read`, `tickets:read` |
| `services` | `read` plus `services:power`, `services:manage`, `ocd:manage` |
| `support` | `tickets:read`, `tickets:write`, `services:read` |
| `full` | every permission |
