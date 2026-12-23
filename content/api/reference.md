---
related: api/keys, api/errors, api/tutorials
ref: OpenAPI specification | https://api.vaultscope.de/api/openapi/storefront.json
---

# Endpoint reference

Paths are relative to `https://api.vaultscope.de/api/storefront`. Request and response schemas are in the [OpenAPI specification](https://api.vaultscope.de/api/openapi/storefront.json), which you can import into Postman, Insomnia or a client generator.

## Key and account

| Method | Path | Permission | Description |
|---|---|---|---|
| GET | `/api-keys/self` | any key | The calling key: permissions, channels, expiry |
| GET | `/profile` | `account:read` | Your profile |
| GET | `/profile/billing-emails` | `account:read` | Invoice recipients |
| GET | `/profile/passkeys` | `account:read` | Your passkeys |
| GET | `/activity` | `account:read` | Activity log |
| GET | `/api-keys` | `account:read` | Your keys, without secrets |

## Catalog

| Method | Path | Permission | Description |
|---|---|---|---|
| GET | `/catalog` | any key | Orderable products and prices |
| GET | `/ocd/apps` | any key | OCD app catalog |
| GET | `/ocd/apps/{slug}` | any key | One app with variables and minimum plan |
| GET | `/ocd/games` | any key | Game server types and minimum specs |
| GET | `/dedicated/products/{id}/options` | any key | Hardware options of a dedicated product |
| GET | `/config` | any key | Public settings, such as the tax rule |
| GET | `/options` | any key | Operating system images and order form fields |
| GET | `/blog`, `/blog/{slug}`, `/blog/tags` | any key | Blog posts |
| GET | `/partners/{slug}`, `/ps/{slug}` | any key | Partner offers |

## Services

| Method | Path | Permission | Description |
|---|---|---|---|
| GET | `/services` | `services:read` | All your services |
| GET | `/services/{id}` | `services:read` | One service |
| PATCH | `/services/{id}` | `services:manage` | Rename: `{"name": "…"}`, 1 to 64 characters |
| GET | `/services/{id}/ports` | `services:read` | Ports of a game server or OCD app |
| POST | `/services/{id}/start` | `services:power` | Start |
| POST | `/services/{id}/stop` | `services:power` | Graceful stop |
| POST | `/services/{id}/restart` | `services:power` | Restart |
| POST | `/services/{id}/kill` | `services:power` | Force stop |
| POST | `/services/{id}/reinstall` | `services:manage` | Reinstall (erases data) |
| POST | `/services/{id}/cancel` | `services:manage` | Cancel at period end |
| POST | `/services/{id}/uncancel` | `services:manage` | Revoke the cancellation |
| DELETE | `/services/{id}` | `services:manage` | Delete immediately |

## OCD

| Method | Path | Permission | Description |
|---|---|---|---|
| GET | `/ocd/instances/{id}/logs` | `ocd:read` | Recent container logs |
| GET | `/ocd/instances/{id}/pelican` | `ocd:read` | Panel server details, link and ports |
| GET | `/ocd/instances/{id}/version` | `ocd:read` | Installed and available version |
| POST | `/ocd/instances/{id}/update` | `ocd:manage` | Update; keeps `data/` and `public/` |
| PUT | `/ocd/instances/{id}/env` | `ocd:manage` | Save variables (apply after restart) |
| POST | `/ocd/instances/{id}/reinstall` | `ocd:manage` | Reinstall the container |
| POST | `/ocd/instances/{id}/assign-group` | `ocd:manage` | Move to a group |
| GET | `/ocd/instances/{id}/databases` | `ocd:read` | List databases |
| POST | `/ocd/instances/{id}/databases` | `ocd:manage` | Create a database |
| DELETE | `/ocd/instances/{id}/databases/{db_id}` | `ocd:manage` | Delete a database |
| GET | `/ocd/groups` | `ocd:read` | List groups |
| POST | `/ocd/groups` | `ocd:manage` | Create a group |
| PUT | `/ocd/groups/{id}` | `ocd:manage` | Change a group |
| DELETE | `/ocd/groups/{id}` | `ocd:manage` | Delete a group |
| POST | `/ocd/groups/{id}/action` | `ocd:manage` | Power action for a group |
| GET | `/ocd/nodes` | `ocd:read` | Your registered servers |
| POST | `/ocd/nodes` | `ocd:manage` | Register a server as export target |
| DELETE | `/ocd/nodes/{id}` | `ocd:manage` | Remove a server |
| POST | `/ocd/nodes/{id}/verify` | `ocd:manage` | Server check; not available yet, returns `400` |
| GET | `/ocd/domains` | `ocd:read` | Domains and add-on status |
| POST | `/ocd/domains` | `ocd:manage` | Add a domain |
| POST | `/ocd/domains/{domain_id}/verify` | `ocd:manage` | Check DNS and activate |
| POST | `/ocd/domains/{domain_id}/primary` | `ocd:manage` | Make it the primary address |
| DELETE | `/ocd/domains/{domain_id}` | `ocd:manage` | Remove a domain |
| POST | `/ocd/domains/addon` | `billing:pay` | Activate the Domain Add-On |
| DELETE | `/ocd/domains/addon` | `billing:pay` | Cancel the Domain Add-On |
| POST | `/ocd/domains/addon/payment-intent` | `billing:pay` | Start the add-on payment; the card is confirmed in the browser |
| POST | `/ocd/parse-compose` | `ocd:read` or `orders:*` | Validate a Compose file |
| POST | `/ocd/migrate` | `ocd:manage` | Create an export bundle (`destination_type: export_bundle`) |
| GET | `/ocd/migrations` | `ocd:read` | List exports |
| GET | `/ocd/migrations/{id}` | `ocd:read` | One export and its bundle |
| GET | `/ocd/export` | `ocd:manage` | Download the export bundle |

## Orders

| Method | Path | Permission | Description |
|---|---|---|---|
| POST | `/orders` | `orders:create` or `orders:ocd` | [Place an order](orders.md) |
| POST | `/orders/coupon-preview` | `orders:create` or `orders:ocd` | Check a promo code; reserves nothing |
| POST | `/dedicated/products/{id}/quote` | `orders:create` | Price a dedicated configuration |

## Billing

| Method | Path | Permission | Description |
|---|---|---|---|
| GET | `/billing` | `billing:read` | Balance and overview |
| GET | `/invoices` | `billing:read` | Invoices |
| GET | `/invoices/{id}/pdf` | `billing:read` | Invoice PDF |
| POST | `/invoices/{id}/create-payment-intent` | `billing:pay` | Start paying; the card is confirmed in the browser |
| POST | `/invoices/{id}/pay` | `billing:pay` | Submit a payment already confirmed in Stripe |

## Support

| Method | Path | Permission | Description |
|---|---|---|---|
| GET | `/tickets` | `tickets:read` | Your tickets |
| GET | `/tickets/{id}` | `tickets:read` | A ticket with messages |
| POST | `/tickets` | `tickets:write` | Open a ticket |
| POST | `/tickets/{id}/messages` | `tickets:write` | Reply |
| POST | `/tickets/{id}/attachments` | `tickets:write` | Upload an attachment |

## Browser login only

These refuse API keys with `403`: creating and revoking keys, all profile changes, service credentials, IPMI and console sessions, database password resets, checkout links and starting order payments.
