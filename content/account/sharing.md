---
related: ocd/panel, account/billing, api/keys
ref: Your services | https://vaultscope.de/dashboard
---

# Share or hand over a service

Give others access to a single app or game server without sharing your password, or pass a service on to another account for good.

## Invite someone

1. Open the app or game server and go to **Settings → Shared access**.
2. Select **Invite** and enter the person's email address.
3. Choose what they may use, and select **Send invitation**.

| Permission | Allows |
|---|---|
| Console, start and stop | Read the output, send commands, start, stop and restart |
| Files | Read and change all files |
| Backups | Create, restore and delete backups |
| Schedules | Create and change schedules |
| Databases | Manage the app's databases (apps only) |
| Settings | Change the startup settings |

The person accepts in the dashboard with a VaultScope account under this address; an account is free. They work in the [OCD Panel](../ocd/panel.md) with their own login. Your account and your other services stay private. Each service can have up to 10 people.

> Files can contain passwords and access keys. Give **Files** only to people you trust with them.

**Activity in the OCD panel** on the same page shows who did what.

## Change or end access

Select the pencil to change permissions, or the remove button to end access. It ends immediately. Passwords the person has seen stay valid until you change them.

If a service is shared with you, you find it under **Shared with you** and can give up access there.

## Hand over a service

The service moves to another VaultScope account with everything on it, and keeps running.

1. Open the service and select **Settings → Hand over**.
2. Settle what the page lists. It is not possible while an invoice is open, the service is cancelled or in its trial period, or it still has shared access, a domain of your own, a firewall or a backup storage attached.
3. Confirm with your password and give the code to the new owner. It is shown once and valid for 7 days. You can withdraw it until it is used.
4. The new owner selects [New service](https://vaultscope.de/dashboard/new), enters the code, checks the price and takes the service over.

What changes:

- The new owner pays from the next invoice on. What you have already paid is not refunded.
- You lose access. Your invoices stay in your account.
- Files, databases and stored passwords go along. Remove what is private first.
- If the server has an [encrypted backup](../servers/backups.md#nightly-backup-to-your-storage), write down its password before. You cannot see it afterwards.

> If you take a service over, change all of its passwords. The previous owner knows them.
