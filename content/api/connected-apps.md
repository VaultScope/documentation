---
related: api/keys, mcp/setup, apps/discord
ref: Dashboard: API keys | https://vaultscope.de/dashboard/api
---

# Connected apps and approvals

Connect Claude Code, Codex, Vi and other programs by signing in, without copying a key. You see what each one asks for and can end its access at any time.

## Connect an app

1. Open [API keys](https://vaultscope.de/dashboard/api) and select **Connect an app**. Choose the app and follow the steps; for assistants, see [Set up your assistant](../mcp/setup.md).
2. The app opens vaultscope.de in your browser. Check which program is asking and where the request comes from.
3. Choose what it may do: a preset such as **Read only**, or individual permissions. You can also limit it to selected services.
4. Choose when the access ends, and allow or refuse it. If the app could delete something or cost money, you also confirm with your password or a code.

The app never sees your password. It also cannot read the passwords of your account, servers or storage.

> Only allow a request you have just started yourself. A program chooses its own name, and names are not verified.

## End access

Under **Connected apps**, revoke the app. This takes effect immediately. To use it again, connect it again.

## Be asked first

With **Ask me first** turned on for an app or key, it needs your approval for each deletion, cancellation, reinstall, order and payment.

1. The app tries the action and gets a link instead. The request also appears at the top of your dashboard.
2. Check what it wants to do, then select **Allow once** or **Refuse**.
3. The app tries again. The approval counts for exactly this action, once.

A request expires after 15 minutes. The app can then ask again.

## Limit an app or key to some services

Under **Access to**, choose **Selected services** and pick services or groups. With a group, apps you add to it later are included. Such a key can only get permissions for services and apps, not for orders, invoices or tickets.

## For developers

A key that has to ask first gets `403` with this body:

```json
{
  "error": "The customer has to allow this first. After that, send the same request again.",
  "code": "approval_required",
  "approval_id": "0192f3a1-…",
  "approval_url": "https://vaultscope.de/dashboard/api?approval=0192f3a1-…",
  "expires_at": "2026-12-01T09:15:00Z"
}
```

Show `approval_url` to the user. After they have allowed it, send exactly the same request again.
