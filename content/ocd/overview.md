---
related: ocd/first-app, ocd/domains, ocd/panel
ref: Your apps | https://vaultscope.de/dashboard/odp
ref: Current plans and prices | https://vaultscope.de/deploy
---

# One-Click Deploy (OCD)

OCD runs each app in its own container on VaultScope's managed servers in Falkenstein, Germany. You manage apps in [Dashboard → OCD](https://vaultscope.de/dashboard/odp), through the [REST API](../api/quickstart.md) or with an [AI assistant](../mcp/overview.md). Every app can be [exported](export.md) as a standard Docker Compose project.

## Plans

Each app has a minimum CPU, memory and disk. Smaller plans are rejected at checkout.

| Plan | API value | vCPU (shared) | RAM | Disk |
|---|---|---|---|---|
| Starter | `starter` | 1 | 1 GB | 15 GB |
| Standard | `standard` | 2 | 4 GB | 40 GB |
| Pro | `pro` | 4 | 8 GB | 100 GB |

Current prices are on [vaultscope.de/deploy](https://vaultscope.de/deploy). Every app shows its licence (SPDX identifier) and a link to its source.

## Deploy an app

New to OCD? Follow the [first app tutorial](first-app.md).

1. Open [Deploy Infrastructure](https://vaultscope.de/dashboard/new?category=odp) and choose **One-Click Deploy**.
2. Choose an app. Its entry shows licence, source link and minimum plan.
3. Choose a plan and fill in the required variables, for example an admin password.
4. [Complete checkout](../getting-started/ordering.md).

When it is ready, the app appears under **Dashboard → OCD** as running, and **Container Logs** show its startup output. Only catalog apps run on the managed servers; uploading your own multi-container Compose file is not supported there.

## The app page

| Tab | What it does | API permission |
|---|---|---|
| Overview & Runtime | Start, restart, stop, kill (force stop), reinstall, group assignment, **View in OCD** | `services:power`, `services:manage` |
| Domains & Routing | [Web addresses for the app](domains.md) | `ocd:manage` |
| Portable Docker Compose & Migration | View the Compose definition and [export](export.md) | `ocd:manage` |
| Environment Variables (.env) | Runtime settings | `ocd:manage` |
| Databases | [Databases for the app](databases.md) | `ocd:read`, `ocd:manage` |
| Container Logs | Recent output; look here first when an app does not start | `ocd:read` |

For a live console and file access, use the [OCD Panel](panel.md).

## Environment variables

1. Open the app and the **Environment Variables (.env)** tab. The app must be running to save.
2. Edit or add variables (at most 64 per container) and save.
3. Select **Restart**. New values apply only after a restart.

### Reserved variable names

Names must start with a letter or underscore and contain only letters, digits and underscores. These are rejected:

- Exactly: `PATH`, `HOME`, `SHELL`, `USER`, `STARTUP`, `STARTUP_COMMAND`, `APP_IMAGE`, `OCD_APP_SLUG`, `DOCKER_HOST`, `DOCKER_TLS_VERIFY`, `DOCKER_CERT_PATH`, `LD_PRELOAD`, `LD_LIBRARY_PATH`
- Starting with: `VAULTSCOPE_`, `PELICAN_`, `P_SERVER_`, `SERVER_`, `ALLOCATION_`, `NODE_`

## Updates

The app page shows the installed version and whether a newer one is available. An update keeps the files in `data/` and `public/`. [Export](export.md) first if the data matters.

## Cancel or delete

**Cancel at Period End** keeps the app until the paid period ends. **Delete Application** removes it and its data immediately. [Export](export.md) first.

## When an app does not start

1. Read the last lines of **Container Logs** before the exit.
2. The usual causes are a missing or wrong variable, a plan that is too small, or a port the app does not listen on.
3. Fix it, then **Restart**. Use **Reinstall** only as a last resort: it runs the installation again.

## Groups

Put related apps, for example an app, its cache and a worker, in one group. They share a private network and reach each other by service name. You can also start or stop a whole group at once.
