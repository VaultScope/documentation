---
related: servers/dedicated, ocd/overview
ref: Cloud VPS waitlist | https://vaultscope.de/infrastructure/cloud#waitlist
---

# Cloud VPS

> Cloud VPS cannot be ordered yet. [Join the waitlist](https://vaultscope.de/infrastructure/cloud#waitlist) to hear when plans open. This page describes how servers work once available.

## Connect over SSH

1. Create a key if you have none: `ssh-keygen -t ed25519 -C "you@example.com"`
2. Add the public key when ordering, or to `~/.ssh/authorized_keys` on the server.
3. Add a host entry so that `ssh my-vps` is enough:

```text
Host my-vps
  HostName SERVER_IP
  User root
  IdentityFile ~/.ssh/id_ed25519
```

## Manage the server

| Button | Effect |
|---|---|
| Start / Restart / Stop | Power actions |
| Console | Browser console; works when SSH or your firewall locks you out |
| Reinstall | Fresh operating system (Debian 12 by default). Erases the disk |
| Cancel at Period End / Revoke Cancel | Ends the server when the paid period ends, or undoes that |
| Delete Instance Immediately | Deletes the server and its data now |

## Locked out by the firewall

Open **Console** on the server page, sign in and fix the `ufw` or `nftables` rule. No reinstall is needed.

## Reverse DNS

Create the A record for your hostname first, then [open a ticket](../help/support.md) with the IP and hostname.
