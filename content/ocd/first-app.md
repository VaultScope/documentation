---
related: ocd/overview, ocd/domains, getting-started/ordering
ref: New service | https://vaultscope.de/dashboard/new?category=odp
---

# Tutorial: deploy your first app

This walkthrough deploys Uptime Kuma, a monitoring tool, and puts it on its own address. You need a [VaultScope account](../account/account-and-security.md#create-an-account).

## 1. Choose the app

Select [New service](https://vaultscope.de/dashboard/new?category=odp) and choose **Uptime Kuma**. The entry shows its licence, source and minimum plan.

## 2. Choose a plan and order

Pick a size, fill in any required settings, accept the terms and [pay](../getting-started/ordering.md#place-an-order).

## 3. Wait for it to start

The app appears under **Services** as "Being set up" and shows **Running** after a few minutes. If it does not start, open it and read **Logs**.

## 4. Open it

The app already has a free `*.vaultscope.dev` address with HTTPS. Select **Open** at the top of its page and create the app's admin account straight away, before someone else does.

## 5. Use your own domain (optional)

With the [Domain Add-On](domains.md#what-is-included), add a domain such as `status.example.com` and create the [DNS records](domains.md#dns-records-for-your-own-domain).

## 6. Keep it safe

- Turn on **Back up every night** under [Backups](backups.md).
- Select **Update** on the overview when a newer version is available, or turn on [automatic updates](automation.md#automatic-updates).
- [Set up an alert](../account/alerts.md) for crashes and full storage.

## Stop paying

Choose **Settings → Cancel service → At period end**. Download a backup of what you need before the end date.
