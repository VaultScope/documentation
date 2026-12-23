---
related: account/billing, account/policies, api/orders
ref: Deploy Infrastructure | https://vaultscope.de/dashboard/new
ref: Hosting terms | https://vaultscope.de/legal/hosting-terms
ref: Cancellation policy | https://vaultscope.de/legal/cancellation
---

# Ordering

## Place an order

1. Open [Deploy Infrastructure](https://vaultscope.de/dashboard/new) ("Order New" or "Deploy" in the dashboard).
2. Pick a category and a plan. A category without available plans shows nothing.
3. Configure it: OCD asks for an app and its variables, dedicated servers for hardware options and a billing term, SFTP storage for a size.
4. Check the summary: recurring price, one-time setup fee, VAT and total.
5. Tick both boxes: you accept the Terms of Service, Hosting Terms and Cancellation Policy, and you ask for provisioning to start before the 14-day withdrawal period ends.
6. Pay in the Stripe form. Orders totalling €0 skip payment.

## Billing terms

| Term | Months | API value |
|---|---|---|
| Monthly | 1 | `monthly` |
| Quarterly | 3 | `quarterly` |
| Semiannual | 6 | `semiannually` |
| Annual | 12 | `annually` |
| Triennial | 36 | `triennially` |

Terms longer than monthly are offered only for configurable dedicated servers where enabled.

## Promo codes and trials

Promo codes are checked before payment; an invalid code is rejected and no order is created. Trials show both the trial amount (often €0.00) and the regular price.

## Partner offers

Ordering through a partner link (`vaultscope.de/ps/...`) applies the partner's campaign; ordering in the dashboard does not. A campaign can change trial length or storage, and the regular renewal price is always shown. OCD campaigns may be limited to one app, and most can be used once per account. Some include the [Domain Add-On](../ocd/domains.md#what-is-included) for 1 to 12 months. That grant ends with the period or when you delete the app, and never replaces an add-on you pay for.

## Track your order

See **Dashboard → Orders**.

| Status | Meaning |
|---|---|
| Payment Received | We have your payment |
| Provisioning | The service is being set up (dedicated servers: up to 7 business days) |
| Hardware Setup and OS Install | Dedicated servers only |
| Action Required | We need something from you |
| Active / Ready | The service is yours to use |
| Cancelled | The order will not be delivered |

When it is Active, the service appears in its dashboard section and the invoice under **Billing**.

## Ordering with the API or an assistant

API keys cannot pay. A paid order returns a checkout link for you to open; free and trial orders start immediately. See [Orders through the API](../api/orders.md).
