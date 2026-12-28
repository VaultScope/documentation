---
related: mcp/overview, api/keys, api/reference
ref: Model Context Protocol | https://modelcontextprotocol.io
---

# MCP tools, resources and prompts

Tools marked **(confirm)** act only when called with `confirm: true`, so the assistant has to ask you first. A tool whose permission is missing returns an error. If [Ask me first](../api/connected-apps.md#be-asked-first) is on, some tools return a link that you have to approve.

## Catalog and platform (no sign-in)

| Tool | Parameters | Does |
|---|---|---|
| `vaultscope_list_products` | `category?` | Products and prices |
| `vaultscope_search_ocd_apps` | `query?, category?, min_tier?, managed_only?, limit?` | Search OCD apps |
| `vaultscope_check_tier_compatibility` | `slug, tier?` | Smallest plan for an app, or whether one fits |
| `vaultscope_get_platform_info` | `topic?` | Plans, domains, permissions, licensing |

## Account

| Tool | Permission | Parameters | Does |
|---|---|---|---|
| `vaultscope_whoami` | any key | — | The key's name, permissions, channels, expiry |
| `vaultscope_recent_activity` | `account:read` | `limit?` | Recent account activity |

## Services

| Tool | Permission | Parameters | Does |
|---|---|---|---|
| `vaultscope_list_services` | `services:read` | `status?, query?` | Your services |
| `vaultscope_get_service` | `services:read` | `service_id` | One service, without credentials |
| `vaultscope_service_power` | `services:power` | `service_id, action, confirm?` | start, stop, restart, kill; stop and kill **(confirm)** |
| `vaultscope_cancel_service` | `services:manage` | `service_id, action, confirm?` | Cancel **(confirm)** or resume |
| `vaultscope_reinstall_service` | `services:manage` | `service_id, os?, confirm` | Reinstall a VPS or dedicated server; erases all data **(confirm)**. Without `os` it lists the available systems |

## OCD apps and domains

| Tool | Permission | Parameters | Does |
|---|---|---|---|
| `vaultscope_my_ocd_instances` | `services:read` | — | Your OCD apps |
| `vaultscope_manage_ocd_power` | `services:power` | `service_id, action` | start, stop, restart |
| `vaultscope_get_ocd_logs` | `ocd:read` | `service_id, tail?` | Last log lines (default 200) |
| `vaultscope_update_ocd_env` | `ocd:manage` | `service_id, env, confirm` | Save variables **(confirm)** |
| `vaultscope_list_ocd_groups` | `ocd:read` | — | Your groups |
| `vaultscope_list_ocd_nodes` | `ocd:read` | — | Your registered servers |
| `vaultscope_list_my_domains` | `ocd:read` | `service_id?` | Domains and add-on status |
| `vaultscope_add_ocd_domain` | `ocd:manage` | `service_id, domain_type, domain, target_port?` | Add a domain; returns DNS records |
| `vaultscope_verify_ocd_domain` | `ocd:manage` | `domain_id, set_as_primary_hostname?` | Check DNS and activate |

## Orders

| Tool | Permission | Parameters | Does |
|---|---|---|---|
| `vaultscope_order_ocd_app` | `orders:ocd` | `app_slug, tier, env?, hostname?, group_id?, target_node_id?, promo_code?` | Order an OCD app |
| `vaultscope_order_product` | `orders:create` | `product_id, billing_cycle?, config_options?, config?, hostname?, promo_code?, order_notes?` | Order any product |
| `vaultscope_check_coupon` | `orders:create` or `orders:ocd` | `product_id, promo_code, billing_cycle?, config_options?` | Check a promo code |
| `vaultscope_get_dedicated_options` | any key | `product_id` | Dedicated hardware options |
| `vaultscope_quote_dedicated` | `orders:create` | `product_id, billing_cycle?, config_options?` | Exact dedicated price |

## Billing and support

| Tool | Permission | Parameters | Does |
|---|---|---|---|
| `vaultscope_list_invoices` | `billing:read` | `status?` | Invoices |
| `vaultscope_billing_overview` | `billing:read` | — | Balance and overview |
| `vaultscope_list_tickets` | `tickets:read` | `status?` | Your tickets |
| `vaultscope_get_ticket` | `tickets:read` | `ticket_id` | Ticket with messages |
| `vaultscope_create_ticket` | `tickets:write` | `subject, content, priority?, related_service_id?` | Open a ticket |
| `vaultscope_reply_ticket` | `tickets:write` | `ticket_id, content` | Reply |

## Resources

| URI | Contents | Needs |
|---|---|---|
| `vaultscope://catalog/products` | Products and prices | — |
| `vaultscope://ocd/templates` | OCD app catalog | — |
| `vaultscope://docs/overview` | Platform overview | — |
| `vaultscope://account/services` | Your services | `services:read` |

## Prompts

| Prompt | Arguments | Does |
|---|---|---|
| `recommend-ocd-stack` | `workload` | Picks apps and plan, then offers to order |
| `troubleshoot-service` | `service, symptom` | Reads state and logs, suggests a fix |
| `monthly-cost-review` | — | Summarises spend, renewals and unpaid invoices |
