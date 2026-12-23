---
related: ocd/panel, ocd/domains, getting-started/ordering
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

1. Open [Game Servers](https://vaultscope.de/infrastructure/gameservers) and choose a plan.
2. Pick the game and type, for example Minecraft, then Paper.
3. Fill in the settings. Empty fields use the default, usually the latest version. For Minecraft, accept the Minecraft EULA.
4. Complete checkout. Setup starts after payment.

The first start downloads the game. Most servers are ready in a few minutes; large modpacks and Rust can take 10 to 20 minutes. The console shows progress.

## Connect

Open the server in the dashboard. The **Connect** card shows the address as host name and as IP, each with its port, plus any query or RCON ports. For example:

```text
fsn1.ocd.vaultscope.de:6012
```

The port is reserved for your server for as long as it exists. Do not change it in the game's config files; the server only listens on the assigned port.

## Start, stop, settings

**Stop** lets the game save and shut down cleanly. **Kill** ends it at once and can lose progress.

To change settings, select **View in OCD** and open the **Startup** tab. For a new game version or modpack, then select **Reinstall** in the dashboard so the new files are downloaded; otherwise a restart is enough.

> Reinstall runs the game installer again. Worlds and configs usually stay, but a modpack reinstall can replace mod and config folders. Download a copy of your world first.

A server stays the game it was ordered as. For a different game, order a new server.

## Plugins, mods and worlds

- Paper and Purpur plugins go into `plugins/`; Fabric, Forge and NeoForge mods into `mods/`.
- Upload through the file manager or [SFTP](../ocd/panel.md#files-over-sftp), then restart.
- Your own world: stop the server, upload the world folder (Minecraft: `world/`), start again.
- Rust: choose Oxide or Carbon under Startup; plugins go into the folder that framework creates.

## Backups

Download your world folder regularly over SFTP, or compress it in the file manager and download the archive. You can keep copies on [SFTP storage](../storage/sftp-storage.md).

## Cancel or delete

Cancel in the dashboard. When the server is deleted, its files are removed and its ports released, so download what you want to keep before the end date.

## Common problems

| Problem | What to do |
|---|---|
| Cannot connect | Wait until the console says the server is ready (Minecraft: "Done"), and copy address and port exactly |
| Stops with "out of memory" | Remove heavy mods or move to a plan with more RAM |
| Modpack install fails | Check the project ID and that the pack has a server version, then Reinstall |
| Anything else | [Open a ticket](../help/support.md) with the server name and the console output |
