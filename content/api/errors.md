---
related: api/keys, help/support
ref: Status page | https://status.vaultscope.de/status/vs
---

# Errors and limits

```json
{ "error": "This API key does not have the permission required for this request." }
```

## Status codes

| Status | Meaning | What to do |
|---|---|---|
| `400` | Invalid input, unknown product, invalid promo code, reserved variable name | The message says what is wrong |
| `401` | Key missing, malformed, revoked or expired | Check the header and the key |
| `402` | Paid order placed with a key | Open `checkout_url` |
| `403` | Missing permission, wrong channel or browser-only endpoint | See below |
| `404` | Does not exist or belongs to another account | Check the ID |
| `429` | More than 120 requests per minute | Wait and retry |
| `5xx` | Our side or an upstream system failed | Retry later; check the [status page](https://status.vaultscope.de/status/vs) |

## 403 messages

| Message contains | Cause |
|---|---|
| does not have the permission required | Create a key with the [permission](keys.md#permissions) the endpoint needs |
| restricted to the VaultScope MCP server | An MCP-only key was used directly |
| not enabled for MCP | An API-only key was used through the hosted MCP server |
| cannot attach payments | Remove `payment_intent_id`; you get a checkout link |
| may only order OCD products | The key has `orders:ocd` and ordered something else |

## Retries

Retry `429` and `5xx` with exponential backoff (1 s, 2 s, 4 s, up to a minute). Do not repeat `400`, `401`, `403` or `404` unchanged. Orders are not idempotent: check `GET /services` before retrying a failed order.
