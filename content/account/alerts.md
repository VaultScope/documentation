---
related: account/notifications, ocd/backups, help/troubleshooting
ref: Alerts | https://vaultscope.de/dashboard/notifications/alerts
ref: ntfy documentation | https://docs.ntfy.sh/
---

# Set up alerts

Get a message when something is wrong with a service, before others tell you.

## Add an alert

1. Open **Notifications → Alerts** and select **Add alert**.
2. Choose where the message should go.
3. Choose what you want to hear about, and save.
4. Send a test message to check that it arrives.

You can have up to 10 alerts. Pause one while you work on a service, so that it stays quiet.

## What you can be told about

| Event | When |
|---|---|
| Storage almost full | An app, game server or SFTP storage passes the share you choose: 70, 80, 90 or 95% |
| Crash or outage | A service stopped by itself. A server that crashes again and again is reported once an hour |
| Backup failed | A backup, a copy to your storage or a server's nightly backup did not work |
| Automatic update | An [automatic update](../ocd/automation.md#automatic-updates) was installed or undone |
| Invoice due | An invoice has to be paid |

## Where messages can go

| Channel | What you need |
|---|---|
| Email | Nothing; it goes to your account address |
| Direct message on Discord | A linked Discord account, and membership in our Discord server with direct messages allowed |
| Discord channel | The channel's webhook address, from **Edit channel → Integrations** in Discord |
| ntfy | A topic address, and an access token if the topic is protected |
| Webhook | An address that accepts `POST` requests |

## Check a webhook

Each request has a JSON body with `id`, `event`, `service_id`, `title`, `text`, `url` and `created_at`. `event` is `storage`, `crash`, `backup`, `update` or `invoice`.

It is signed with the secret you see once when you add the webhook. `X-VaultScope-Signature` is `sha256=` followed by the HMAC-SHA256 of the `X-VaultScope-Timestamp` header, a dot and the raw body:

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

export function isFromVaultScope(headers, rawBody, secret) {
  const time = headers['x-vaultscope-timestamp'];
  const expected = 'sha256=' + createHmac('sha256', secret).update(`${time}.${rawBody}`).digest('hex');
  const got = headers['x-vaultscope-signature'] ?? '';
  const fresh = Math.abs(Date.now() / 1000 - Number(time)) < 300;
  return fresh && got.length === expected.length && timingSafeEqual(Buffer.from(got), Buffer.from(expected));
}
```

Answer with a `2xx` status. Otherwise we try again a few times. Because of that a message can arrive twice; use `id` to recognise it.
