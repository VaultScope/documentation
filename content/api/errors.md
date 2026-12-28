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
| `401` | Key missing, malformed, revoked or expired (reads) | Check the header and the key |
| `402` | Paid order placed with a key | Open `checkout_url` |
| `403` | Missing permission, wrong channel or browser-only endpoint | See below |
| `404` | Does not exist or belongs to another account | Check the ID |
| `415` | `Content-Type: application/json` is missing on a write | Send the header |
| `422` | A required field is missing or has the wrong type | Compare with the [reference](reference.md) |
| `429` | More than 120 requests per minute | Wait and retry |
| `5xx` | Our side or an upstream system failed | Retry later; check the [status page](https://status.vaultscope.de/status/vs) |

## A write with a bad key

On `POST`, `PUT`, `PATCH` and `DELETE`, a key that is missing, mistyped, revoked or expired gets `403` with an **empty body**, not `401`. Check the key with `GET /api-keys/self`.

`415` and `422` responses are plain text rather than the JSON error object.

## 403 messages

| Message contains | Cause |
|---|---|
| does not have the permission required | Create a key with the [permission](keys.md#permissions) the endpoint needs |
| restricted to the VaultScope MCP server | An MCP-only key was used directly |
| not enabled for MCP | An API-only key was used through the hosted MCP server |
| cannot attach payments | Remove `payment_intent_id`; you get a checkout link |
| only counts for some of your services | The key is [limited to some services](connected-apps.md#limit-an-app-or-key-to-some-services), and this is not one of them |
| has to allow this first | The key has to [ask first](connected-apps.md#be-asked-first). Show `approval_url` to the user |
| may only order OCD products | The key has `orders:ocd` and ordered something else |

## Retries

Retry `429` and `5xx` with exponential backoff (1 s, 2 s, 4 s, up to a minute). Do not repeat `400`, `401`, `403` or `404` unchanged. Orders are not idempotent: check `GET /services` before retrying a failed order.
