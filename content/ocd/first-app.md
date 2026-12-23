---
related: ocd/overview, ocd/domains, getting-started/ordering
ref: Deploy Infrastructure | https://vaultscope.de/dashboard/new?category=odp
---

# Tutorial: deploy your first app

This walkthrough deploys Uptime Kuma, a monitoring tool, and puts it on its own address. You need a [VaultScope account](../account/account-and-security.md#create-an-account).

## 1. Choose the app

Open [Deploy Infrastructure](https://vaultscope.de/dashboard/new?category=odp), choose **One-Click Deploy** and select **Uptime Kuma**. The entry shows its licence, source and minimum plan.

## 2. Choose a plan and order

Pick a plan that meets the minimum, fill in any required variables, accept the terms and [pay](../getting-started/ordering.md#place-an-order).

## 3. Wait for it to start

Follow **Dashboard → Orders** until the order is Active. Then open **Dashboard → OCD**: the app shows as running. If not, read **Container Logs**.

## 4. Open it

The app already has a free `*.vaultscope.dev` address with HTTPS. You find it under **Domains & Routing**. Open it and create the app's admin account straight away, before someone else does.

## 5. Use your own domain (optional)

With the [Domain Add-On](domains.md#what-is-included), add a domain such as `status.example.com` and create the [DNS records](domains.md#dns-records-for-your-own-domain).

## 6. Keep it safe

- Update when the app page offers a newer version.
- [Export](export.md) the Compose definition and back up your data.
- Use the [OCD Panel](panel.md) for the console and files.

## Stop paying

Cancel at period end on the app page. Save what you need before the end date.
