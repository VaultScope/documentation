---
related: ocd/backups, ocd/automation, ocd/domains
ref: Game server plans | https://vaultscope.de/infrastructure/gameservers
ref: Minecraft EULA | https://www.minecraft.net/en-us/eula
---

# Game servers

## Available games

| Game | Notes |
|---|---|
| Minecraft: Paper, Purpur | Bukkit/Spigot/Paper plugins; choose version and build |
| Minecraft: Vanilla | The official server, any release version |
| Minecraft: Fabric, Forge, NeoForge | Mod loaders; choose Minecraft and loader version |
| Minecraft: Modrinth, FTB, CurseForge | Installs a modpack by project ID, optionally a version |
| Rust | Map, world size and seed, Oxide or Carbon, RCON |
| Satisfactory | Dedicated server with autosaves; claim it in-game with its address |
| Palworld | Server name, password, admin password, crossplay |
| FiveM | GTA V roleplay server with txAdmin; needs your own Cfx.re license key |

Plans differ by memory. The order page marks games that need more than the chosen plan offers.

## Order

1. Select [New service](https://vaultscope.de/dashboard/new) and choose **Game server**.
2. Pick the game, the type, for example Paper for Minecraft, and a size.
3. Fill in the settings. Empty fields use the default, usually the latest version. For Minecraft, accept the Minecraft EULA.
4. Complete checkout. Setup starts after payment.

The first start downloads the game. Most servers are ready in a few minutes; large modpacks and Rust can take 10 to 20 minutes. The **Console** shows progress.

## Connect

The address is at the top of the server's page; select it to copy it. For example:

```text
friday-pals.vaultscope.dev:8211
```

Minecraft players only need the name, without the port. **Overview** also shows further ports, such as query or RCON.

The port is reserved for your server for as long as it exists. Do not change it in the game's config files; the server only listens on the assigned port. For a nicer name, see [Domains](../ocd/domains.md#game-servers).

## The server page

| Tab | What you do there |
|---|---|
| Overview | See CPU, RAM, storage and bandwidth, the game's version and all ports |
| Console | Read the output and send commands |
| Files | Upload and edit files, compress and extract archives |
| Backups | [Create and restore backups](../ocd/backups.md) |
| Schedules | [Restart, back up or send commands at set times](../ocd/automation.md) |
| Settings | Name, password, player count, version; [invite others](../account/sharing.md); reinstall; cancel |
| Domains | [Addresses of the server](../ocd/domains.md) |

**Stop** lets the game save and shut down cleanly. **More → Force stop** ends it at once and can lose progress.

## Change settings

1. Go to **Settings**, change the values and select **Save**.
2. Select **Restart now**.
3. After changing the version of Minecraft or of a modpack, also select **Reinstall**, so that the new files are downloaded.

Settings the dashboard does not list are in the [OCD Panel](../ocd/panel.md#startup) under **Startup**.

> Reinstall runs the game installer again. Worlds and configs usually stay, but a modpack reinstall can replace mod and config folders. Create a backup first.

A server stays the game it was ordered as. For a different game, order a new server.

## Plugins, mods and worlds

- Paper and Purpur plugins go into `plugins/`; Fabric, Forge and NeoForge mods into `mods/`.
- Upload under **Files**, or over [SFTP](../ocd/panel.md#files-over-sftp) for files over 20 MB, then restart.
- Your own world: stop the server, upload the world folder (Minecraft: `world/`), start again.
- Rust: choose Oxide or Carbon under **Settings**; plugins go into the folder that framework creates.

## Backups

Turn on **Back up every night** under **Backups**, and keep a second copy in [SFTP storage](../storage/sftp-storage.md) if the world matters to you. See [Back up apps and game servers](../ocd/backups.md).

## Cancel or delete

Cancel under **Settings → Cancel service**. When the server is deleted, its files are removed and its ports released, so download what you want to keep before the end date.

## Common problems

| Problem | What to do |
|---|---|
| Cannot connect | Wait until the console says the server is ready (Minecraft: "Done"), and copy the address exactly |
| Stops with "out of memory" | Remove heavy mods or move to a plan with more RAM |
| Modpack install fails | Check the project ID and that the pack has a server version, then select **Reinstall** |
| Anything else | [Open a ticket](../help/support.md) with the server name and the console output |
