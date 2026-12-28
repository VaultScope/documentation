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

## Add an address

1. Open the app and go to **Domains**.
2. Under **Add an address**, choose **Under vaultscope.dev** and enter a name such as `my-cloud`, or **Your own domain** and enter the full name such as `cloud.example.com`.
3. Leave the port empty to detect it, and select **Add**.
4. A name under `vaultscope.dev` works right away. For your own domain, create the records below, then select **Check DNS** in the menu of the address.

Once the DNS records are right, the certificate is issued. This usually takes a few minutes; until then the address shows "Certificate is being issued".

The **main address** is the one shown on the app's page. To change it, open the menu of an address and select **Set as main address**.

## DNS records for your own domain

```dns
_vaultscope-challenge.cloud.example.com.  TXT    "<token shown on the Domains tab>"
cloud.example.com.                        CNAME  fsn1.vaultscope.dev.

; At the zone apex (example.com itself), where CNAME is not allowed:
example.com.                              A      176.9.0.167
```

The TXT record proves you own the domain; the CNAME (or A record) sends the traffic to us. To check both yourself:

```bash
dig +short TXT _vaultscope-challenge.cloud.example.com
dig +short CNAME cloud.example.com
```

Both must print a value. DNS changes can take from a few minutes to an hour. A proxy in front of the record, such as Cloudflare's orange cloud, hides the CNAME, so the check fails.

## Protect an app with a password

Under **Domains → Password protection**, select **Set up** and enter a name and a password. Visitors then enter both before the app opens, at all of its addresses. The change applies in about a minute.

- Programs that connect to the app, such as a phone app, usually cannot get through any more.
- Under its IP address and port, the app stays open without this password.

## Game servers

A game server's domain points straight at the game, not at a website. For games that support it, such as Minecraft, an SRV record is created so players need no port number.

## Remove an address

Select **Remove** in the menu of the address. It stops pointing to the app immediately; other addresses stay. Remove the DNS records of your own domain as well.
