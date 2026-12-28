---
related: api/quickstart, mcp/overview, api/errors
ref: Dashboard: API keys | https://vaultscope.de/dashboard/api
---

# API keys and permissions

## Create a key

1. Open [Dashboard → API](https://vaultscope.de/dashboard/api).
2. Name the key after where it will live, for example `grafana` or `claude-desktop`.
3. Pick a preset or single permissions, then the channels: REST API, MCP or both.
4. Set an expiry (1 to 3650 days) unless the key must live forever.
5. Copy the token. It starts with `vs_live_`, is shown once, and only a hash is stored.

An account can have up to 25 active keys.

## Store it safely

Keep keys in environment variables or a secret manager, never in source code or screenshots. Use one key per tool so you can revoke one without breaking the others.

## Rotate and revoke

1. Create a new key with the same permissions.
2. Put it where the old one was and check it with `GET /api-keys/self`.
3. Revoke the old key. This takes effect on the next request.

If a key leaks, revoke it at once and check your activity log for actions you did not take.

## Permissions

A request is allowed only if the key has the permission the endpoint needs; otherwise it gets `403`. Catalog data and `GET /api-keys/self` work with every key.

| Permission | Allows |
|---|---|
| `account:read` | Profile, activity log, list of API keys |
| `services:read` | List services and read status, plan and network details. OCD variable values and Compose files are redacted unless the key also has `ocd:manage` |
| `services:power` | Start, stop, restart, force-kill |
| `services:manage` | Reinstall, cancel, resume and delete services |
| `ocd:read` | Logs, groups, own nodes, database list, domains |
| `ocd:manage` | Variables, domains, groups, nodes, databases, migrations, export |
| `orders:ocd` | Order OCD apps only |
| `orders:create` | Order any product; dedicated server quotes |
| `billing:read` | Invoices, PDFs, billing overview |
| `billing:pay` | Start invoice payments, submit payments already confirmed in Stripe, manage the Domain Add-On. A key can never charge a card itself |
| `tickets:read` | List and read tickets |
| `tickets:write` | Open and answer tickets, upload attachments |

Permissions do not include each other: a key with `services:power` also needs `services:read` to list services.

## Presets

| Preset | Permissions | Channels |
|---|---|---|
| Read only | `account:read` `billing:read` `ocd:read` `services:read` `tickets:read` | api, mcp |
| Order OCD apps | `ocd:read` `orders:ocd` `services:read` | api, mcp |
| Operate services | `ocd:manage` `ocd:read` `services:power` `services:read` | api, mcp |
| Support only | `services:read` `tickets:read` `tickets:write` | api, mcp |
| MCP only (full) | everything | mcp |
| API only (full) | everything | api |
| Full access | everything | api, mcp |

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
