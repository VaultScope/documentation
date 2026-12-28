---
related: ocd/first-app, ocd/domains, ocd/backups
ref: Your apps | https://vaultscope.de/dashboard/odp
ref: Current plans and prices | https://vaultscope.de/deploy
---

# One-Click Deploy (OCD)

OCD runs each app in its own container on VaultScope's managed servers in Falkenstein, Germany. You manage apps in the [dashboard](https://vaultscope.de/dashboard/odp), through the [REST API](../api/quickstart.md) or with an [AI assistant](../mcp/overview.md). You can [move every app](export.md) to a server of your own at any time.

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

1. Select [New service](https://vaultscope.de/dashboard/new?category=odp) and choose an app. Its entry shows licence, source link and minimum plan.
2. Choose a size and fill in the settings, for example an admin password.
3. [Complete checkout](../getting-started/ordering.md).

The app appears under **Services** and runs after a few minutes. Only catalog apps run on the managed servers. To run your own code, choose a runtime such as Node.js or Python; uploading your own multi-container Compose file is not supported there.

## The app page

| Tab | What it does | API permission |
|---|---|---|
| Overview | CPU, RAM, storage and bandwidth for the last 24 hours or 7 days, latest log lines, plan, version and [updates](#updates) | `ocd:read` |
| Logs | Recent output to search, pause, copy or download; look here first when an app does not start | `ocd:read` |
| Files | Browse, edit, upload, download, compress and extract | `ocd:manage` |
| Backups | [Manual and nightly backups](backups.md) | `ocd:read`, `ocd:manage` |
| Schedules | [Restarts, backups and commands at set times](automation.md) | `ocd:manage` |
| Settings | [Environment variables](#environment-variables), [databases](databases.md), [automatic updates](automation.md#automatic-updates), [shared access](../account/sharing.md), plan and price, reinstall | `ocd:manage`, `services:manage` |
| Domains | [Addresses of the app](domains.md) | `ocd:read`, `ocd:manage` |

**Restart** and **Stop** are at the top of the page and need `services:power` through the API. **More** has **Open in OCD panel**, **Move to your own server** and **Force stop**. Use **Force stop** only if a normal stop does not work: unsaved data can be lost.

## Environment variables

1. Open the app and go to **Settings**.
2. Change the values and select **Save**.
3. Select **Restart now**. New values apply only after a restart.

**Import .env** fills in the values from a `.env` file; it is read in your browser only. **Export .env** saves the current values without secrets. Secrets that are set are not shown; enter a new value to change one.

### Variables of your own

Runtimes such as Node.js, Python and Java also take variables of your own, for example `DISCORD_TOKEN`. Add them under **Settings → Your own variables**, up to 64 per app, then restart. To add several, paste the contents of a `.env` file into a name field.

They are stored in the file `.vs-variables` in the main folder of the app and are part of its backups. Ready-made apps and games take only the settings they offer.

### Reserved variable names

Names must start with a letter or underscore and contain only letters, digits and underscores. These are rejected:

- Exactly: `PATH`, `HOME`, `SHELL`, `USER`, `STARTUP`, `STARTUP_COMMAND`, `APP_IMAGE`, `APP_VERSION`, `OCD_APP_SLUG`, `DOCKER_HOST`, `DOCKER_TLS_VERIFY`, `DOCKER_CERT_PATH`, `LD_PRELOAD`, `LD_LIBRARY_PATH`, `SERVER_MEMORY`, `SERVER_IP`, `SERVER_PORT`, `SERVER_UUID`
- Starting with: `VAULTSCOPE_`, `PELICAN_`, `P_SERVER_`, `ALLOCATION_`

## Updates

**Overview** shows the installed version and whether a newer one is available. Select **Update**, create a backup in the same window, and confirm. The app is unavailable until it has restarted. An update keeps your files, but a new version can change the format of its data, which only a backup can undo.

To update without doing it yourself, turn on [automatic updates](automation.md#automatic-updates).

A database app is not upgraded to a new major version in place. Order a new one and move your data with a dump.

## Cancel or delete

Under **Settings → Cancel service**, choose **At period end** or **Immediately**. Both delete all files of the app when it ends. [Download a backup](backups.md#download-a-backup) or [move the app](export.md) first.

## When an app does not start

1. Read the last lines under **Logs** before the exit.
2. The usual causes are a missing or wrong setting, a plan that is too small, or a port the app does not listen on.
3. Fix it, then **Restart**. Use **Settings → Reinstall** only as a last resort: it runs the installation again and may overwrite files that belong to it. Create a backup first.

## Groups

Put related apps, for example an app, its cache and a worker, in one group. You can then start, stop or restart them with one click.

1. Under [OCD apps](https://vaultscope.de/dashboard/odp), create a group and choose its apps. You can also choose the group when you order an app.
2. Use the menu of the group to start, stop or restart all of its apps.

Deleting a group only ends the grouping; the apps keep running.
