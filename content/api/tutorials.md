---
related: api/reference, api/orders, api/errors
ref: OpenAPI specification | https://api.vaultscope.de/api/openapi/storefront.json
ref: jq | https://jqlang.org
---

# API tutorials

The examples use `curl` and [`jq`](https://jqlang.org), with a [key](keys.md) in `VAULTSCOPE_API_KEY`. Set up once:

```bash
API=https://api.vaultscope.de/api/storefront
AUTH="Authorization: Bearer $VAULTSCOPE_API_KEY"
```

## List your services

Needs `services:read`.

```bash
curl -s "$API/services" -H "$AUTH" | jq .
```

Note the `id` of a service; the next examples call it `SERVICE_ID`.

## Restart a service

Needs `services:power`.

```bash
curl -s -X POST "$API/services/SERVICE_ID/restart" -H "$AUTH"
```

`start`, `stop` and `kill` work the same way.

## Change variables and restart

Needs `ocd:manage` and `services:power`. `env` replaces the stored set, so send **every** variable you want to keep. Only settings the app has are accepted; `GET /ocd/apps/{slug}` lists them. For variables of your own, such as a bot token, send `{ "variables": { ... } }` to `PUT /ocd/instances/{id}/variables` in the same way.

```bash
curl -s -X PUT "$API/ocd/instances/SERVICE_ID/env" -H "$AUTH" \
  -H "Content-Type: application/json" \
  -d '{ "env": { "MAIN_FILE": "server.js" } }'

curl -s -X POST "$API/services/SERVICE_ID/restart" -H "$AUTH"
```

## Add a domain

Needs `ocd:manage`. `domain_type` is `vaultscope_subdomain` (give a prefix) or `custom_domain` (give the full name).

```bash
curl -s -X POST "$API/ocd/domains" -H "$AUTH" -H "Content-Type: application/json" \
  -d '{ "service_id": "SERVICE_ID", "domain": "cloud.example.com", "domain_type": "custom_domain" }'
```

Create the [DNS records](../ocd/domains.md#dns-records-for-your-own-domain), then verify:

```bash
curl -s -X POST "$API/ocd/domains/DOMAIN_ID/verify" -H "$AUTH" \
  -H "Content-Type: application/json" -d '{}'
```

## Create a database

Needs `ocd:manage`.

```bash
curl -s -X POST "$API/ocd/instances/SERVICE_ID/databases" -H "$AUTH" \
  -H "Content-Type: application/json" -d '{ "database": "appdb" }'
```

## Export an app

Needs `ocd:manage`. `scope` is `app`, `group` or `stack` (everything).

```bash
curl -s -X POST "$API/ocd/migrate" -H "$AUTH" -H "Content-Type: application/json" \
  -d '{ "destination_type": "export_bundle", "scope": "app", "service_ids": ["SERVICE_ID"] }'
```

See [Export and move your apps](../ocd/export.md).

## Download all invoices

Needs `billing:read`.

```bash
for id in $(curl -s "$API/invoices" -H "$AUTH" | jq -r '.[].id'); do
  curl -s "$API/invoices/$id/pdf" -H "$AUTH" -o "invoice-$id.pdf"
done
```

## Open a ticket

Needs `tickets:write`. `category` is `support` for technical and billing questions. `priority` is `low`, `normal`, `high` or `critical` (urgent).

```bash
curl -s -X POST "$API/tickets" -H "$AUTH" -H "Content-Type: application/json" \
  -d '{ "category": "support", "priority": "normal",
        "subject": "App returns 502", "content": "Since 09:00 UTC ...",
        "related_service_id": "SERVICE_ID" }'
```

## Cancel at the end of the period

Needs `services:manage`. Undo with `/uncancel`.

```bash
curl -s -X POST "$API/services/SERVICE_ID/cancel" -H "$AUTH" \
  -H "Content-Type: application/json" -d '{ "mode": "period_end" }'
```

## Deploy from a CI pipeline

Restart an app after a successful GitHub Actions job. Use a key with only `services:power`, on the REST API channel:

```yaml
- name: Restart app
  env:
    VAULTSCOPE_API_KEY: ${{ secrets.VAULTSCOPE_API_KEY }}
  run: |
    curl --fail-with-body -s -X POST \
      https://api.vaultscope.de/api/storefront/services/${{ vars.VS_SERVICE_ID }}/restart \
      -H "Authorization: Bearer $VAULTSCOPE_API_KEY"
```
