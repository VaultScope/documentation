---
related: ocd/backups, ocd/overview, game-servers/game-servers
ref: Hosting terms: updates | https://vaultscope.de/legal/hosting-terms
ref: Cron expressions explained | https://crontab.guru
---

# Schedules and automatic updates

Let an app or game server restart, back itself up, run commands and update without you.

## Create a schedule

1. Open the service and go to **Schedules**.
2. Select **Create the first schedule**, or **New schedule** if you already have one.
3. Enter a name and choose when it runs: hourly, daily, weekly, monthly or at times of your own. Check the time zone.
4. Choose what it does: start, stop, restart, create a backup or send a command. A schedule can have up to 10 steps, with a wait between them.
5. Save, then select **Run now** once to check it.

**Skip while stopped** keeps a schedule from acting on a service you have stopped. A service can have up to 20 schedules.

### Example: a nightly restart with a warning

| Step | Wait before | Action |
|---|---|---|
| 1 | | Command `say Restart in 5 minutes` |
| 2 | 5 minutes | Command `save-all` |
| 3 | 10 seconds | Restart |

These are Minecraft commands. Use the ones your game understands.

### Times of your own

Enter minute, hour, day, month and weekday as in cron: `*`, numbers, lists such as `1,15`, ranges such as `1-5` and steps such as `*/6`. A schedule runs at most once every five minutes.

> Schedules made in the OCD Panel are listed, too. Some of them can only be edited there.

## Automatic updates

Under **Settings → Automatic updates**, an app or game server can update itself.

1. Choose the days and the hours in which an update may start.
2. Decide whether new major versions, such as from 1.9 to 2.0, are included. They often need changes by hand.
3. Confirm that you know the risks, and save.

For each update we create a backup, install the new version and check whether it runs. If the app isn't running steadily 20 minutes later, the old version and the backup are restored. Data added in between is lost.

The backup replaces the oldest one if all slots are used. Locked backups stay. While the service is stopped, it is not updated.

### When it is not available

| The page says | What to do |
|---|---|
| It loads the newest version at every start | Create a schedule that restarts it |
| A fixed version is set | Choose `latest` in the settings |
| It has a database that is not part of its backups | [Save the database](databases.md#back-up-a-database) and update by hand |

To hear about updates, [set up an alert](../account/alerts.md).
