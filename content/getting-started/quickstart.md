---
related: account/account-and-security, getting-started/ordering, getting-started/dashboard
ref: Create an account | https://vaultscope.de/register
---

# Quickstart

From a new account to a running service. Most people are done in ten minutes; dedicated servers take longer to deliver.

1. [Create your account](../account/account-and-security.md#create-an-account) and confirm your email address.
2. [Secure it](../account/account-and-security.md#two-factor-authentication) with two-factor authentication or a passkey.
3. [Choose a service](#choose-a-service).
4. [Order it](ordering.md).

## Choose a service

| Service | Good for | You get |
|---|---|---|
| [One-Click Deploy (OCD)](../ocd/overview.md) | Apps, databases, small web services without server administration | A container running your app, with domains and HTTPS |
| [Game servers](../game-servers/game-servers.md) | Minecraft, Rust, Satisfactory, Palworld, FiveM | A game server with console, files and SFTP |
| [SFTP storage](../storage/sftp-storage.md) | Backups, archives, file exchange | Storage reachable over SFTP, rclone, SSHFS or the browser |
| [Dedicated server](../servers/dedicated.md) | Heavy workloads, GPUs, full control | A whole machine with root access and IPMI/KVM |
| [Cloud VPS](../servers/cloud-vps.md) | Root access on a virtual server | Not orderable yet; you can join the waitlist |

Available plans and prices come from the live catalog. If you are unsure: for backups choose SFTP storage; to run an app without managing a server choose OCD.

## Who takes care of what

| | OCD | SFTP storage | Dedicated / VPS |
|---|---|---|---|
| Hardware and network | VaultScope | VaultScope | VaultScope |
| Operating system and updates | VaultScope | VaultScope | You |
| App configuration | You, through variables | — | You |
| Backups | You (export, or copy to SFTP) | You decide what to store | You |
| HTTPS certificates | Automatic | Automatic for the web client | You |
