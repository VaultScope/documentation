---
related: getting-started/ordering, api/reference, mcp/tools
ref: OpenAPI specification | https://api.vaultscope.de/api/openapi/storefront.json
---

# Orders through the API

Keys can place orders but never pay. Needs `orders:ocd` (OCD apps only) or `orders:create` (any product).

## How it works

1. Find the product with `GET /catalog`. For OCD, also check the app's minimum plan with `GET /ocd/apps`.
2. Send `POST /orders` with `product_id`, `billing_cycle` and the product's `config`.
3. Total €0 (trial or full discount): `200` with the new service; setup starts.
4. Total above €0: `402` with a `checkout_url`. Open it in a browser signed in to the same account and pay. The service is created when payment succeeds.

## Request

```bash
curl -s -X POST https://api.vaultscope.de/api/storefront/orders \
  -H "Authorization: Bearer $VAULTSCOPE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "product_id": "0b6c…",
    "billing_cycle": "monthly",
    "promo_code": "WELCOME10",
    "config": { "app_slug": "uptime-kuma", "env": {} }
  }'
```

| Field | Meaning |
|---|---|
| `product_id` | From `GET /catalog`. For OCD, the plan product (`ocd-starter`, `ocd-standard` or `ocd-pro`) |
| `billing_cycle` | `monthly`, `quarterly`, `semiannually`, `annually`, `triennially`, if the product offers it |
| `promo_code` | Optional. An invalid code fails with `400` and the reason. Test one with `POST /orders/coupon-preview` |
| `config` | Product-specific. OCD: `app_slug`, `env`, `ocd_group_id` |

## The 402 response

```json
{
  "status": "payment_required",
  "error": "Payment required. Open checkout_url in a browser to pay; provisioning starts after payment.",
  "checkout_id": "e3a1…",
  "checkout_url": "https://vaultscope.de/dashboard/checkout/e3a1…",
  "product": { "id": "0b6c…", "name": "OCD Container Starter" },
  "amount_net": "4.99",
  "amount_gross": "4.99",
  "currency": "EUR",
  "expires_at": "2026-12-09T10:00:00Z"
}
```

- This is not a failure. Hand the link to a person.
- The link is valid for 24 hours and works once. An account can have at most 20 open links.
- Sending `payment_intent_id` with a key is refused with `403`.
- The checkout page shows product, app, variable names, totals, promo code and the key that created it. Pay only orders you recognise.
- The order data, including variables, is stored until the checkout is completed or expires.

> Orders are not idempotent. Before retrying a failed `POST /orders`, check `GET /services` so you do not order twice.
