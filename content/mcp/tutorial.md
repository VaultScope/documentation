---
related: mcp/tools, api/tutorials
ref: Dashboard: API keys | https://vaultscope.de/dashboard/api
---

# Tutorial: your first session with an assistant

This works with any [connected assistant](setup.md). Each step shows what to type, which permission it needs and what happens.

## 1. Check the connection

> Who am I on VaultScope, and what are you allowed to do?

Needs no particular permission. The assistant calls `vaultscope_whoami` and lists what it may do.

## 2. Find an app and its plan

> I need uptime monitoring. Which apps fit, and what is the smallest plan that runs one?

Needs no permission. The assistant searches the app catalog and checks plan compatibility.

## 3. Order it

Needs `orders:ocd`. If it is missing, connect the assistant again and add it, or create a new key.

> Order Uptime Kuma on the smallest plan that runs it.

The assistant answers with a checkout link. Open it in your browser, check product and price, and pay. Nothing is charged without you.

## 4. Look at it

Needs `services:read` and `ocd:read`.

> Show my services. Is Uptime Kuma running? Summarise its last log lines.

## 5. Change a setting

Needs `ocd:manage` and `services:power`.

> Set the entry file of my Node.js app to server.js and restart it.

This works for apps that have settings; Uptime Kuma is configured in the app itself.

The assistant has to ask for confirmation before it saves variables. Read what it proposes, then approve.

## 6. Add a domain

Needs `ocd:read` and `ocd:manage`.

> Put Uptime Kuma on status.example.com.

You get the [DNS records](../ocd/domains.md#dns-records-for-your-own-domain) to create. When they resolve, say "verify it now". Own domains need the Domain Add-On.

## 7. Get help

Needs `tickets:write` and `ocd:read`.

> Uptime Kuma keeps restarting. Find out why, and if you cannot fix it, open a ticket with the log lines.

## More things to ask

| Ask | Needs |
|---|---|
| "What do I pay each month, and is anything unpaid?" | `billing:read` `services:read` |
| "Which of my services are not running?" | `services:read` |
| "Restart my Minecraft server." | `services:read` `services:power` |
| "Check the promo code WELCOME10 for the Standard plan." | `orders:ocd` |
| "What did change in my account this week?" | `account:read` |
