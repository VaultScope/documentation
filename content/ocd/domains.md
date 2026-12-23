---
related: ocd/overview, api/tutorials, help/troubleshooting
ref: Your apps | https://vaultscope.de/dashboard/odp
---

# Domains and HTTPS

Give an app a free `*.vaultscope.dev` address or connect a domain you own. Certificates are issued automatically.

## What is included

| | `*.vaultscope.dev` | Your own domains |
|---|---|---|
| Included | 1 per active OCD app or game server | None |
| Domain Add-On, €1.99 per month per account | 5 more | Unlimited |

If the add-on ends or is suspended, verified domains stay listed until you remove them. You cannot verify new own domains or exceed the included subdomains until it is active again.

## Add a domain

1. Open the app and go to **Domains & Routing**.
2. Choose **VaultScope Subdomain** and enter a prefix such as `my-cloud`, or **Route Own Custom Domain** and enter the full name such as `cloud.example.com`.
3. Optionally set the container port; leave it empty to detect it. Select **Add Domain Setup**.
4. A VaultScope subdomain works right away. For your own domain, create the records below, then select **Verify & Activate Route**.

## DNS records for your own domain

```dns
_vaultscope-challenge.cloud.example.com.  TXT    "<token shown on the Domains & Routing tab>"
cloud.example.com.                        CNAME  fsn1.vaultscope.dev.

; At the zone apex (example.com itself), where CNAME is not allowed:
example.com.                              A      176.9.0.167
```

The TXT record proves you own the domain; the CNAME (or A record) sends the traffic to us. Check both before verifying:

```bash
dig +short TXT _vaultscope-challenge.cloud.example.com
dig +short CNAME cloud.example.com
```

Both must print a value. DNS changes can take from a few minutes to an hour. A proxy in front of the record, such as Cloudflare's orange cloud, hides the CNAME and makes verification fail.

## Game servers

A game server's domain points straight at the game, not at a website. For games that support it, such as Minecraft, an SRV record is created so players need no port number.
