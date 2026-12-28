---
related: servers/cloud-vps, servers/dedicated, help/troubleshooting
---

# Protect a server with a firewall

By default every port of a server can be reached from the internet. With a firewall, only what you allow gets through. It works in front of the server, so it also protects while the system boots.

Firewalls are available for Cloud VPS, and for dedicated servers where the data centre offers them. If your server page has no **Firewall** under **Network**, use one on the server itself, such as `ufw`.

## Set up a firewall

1. Open the server, go to **Network** and select **Set up** next to **Firewall**.
2. Give it a name and add a rule for each service that should be reachable.
3. Save. The rules apply right away.

| Protocol | Port | From | Allows |
|---|---|---|---|
| TCP | `22` | your own address | SSH, only for you |
| TCP | `80` | empty | Websites and certificates |
| TCP | `443` | empty | Websites over HTTPS |
| ICMP | | empty | Ping |

- **Port**: one port such as `443`, or a range such as `8000-8100`.
- **From**: addresses or networks such as `203.0.113.7` or `2001:db8::/64`, separated by commas. Empty means everyone.
- What the server itself opens is not affected.

> Without a rule for port 22, you can no longer sign in over SSH. The page warns you before you save.

## Use one firewall for several servers

Choose **Use another one** on the second server and select the firewall. A change then applies to all servers that have it; the page names them before you save. You can have up to 20 firewalls with 30 rules each.

## Locked out

Edit the firewall in the dashboard and allow port 22 from your address. If the block comes from a firewall on the server, such as `ufw`, sign in through the **Console** of a VPS, or start the [rescue system](cloud-vps.md#rescue-system).

## Take it off

**Take it off this server** in the firewall's menu makes every port reachable again. The rules are kept, so you can put it back on.
