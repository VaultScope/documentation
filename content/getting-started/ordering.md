---
related: account/billing, account/policies, api/orders
ref: New service | https://vaultscope.de/dashboard/new
ref: Hosting terms | https://vaultscope.de/legal/hosting-terms
ref: Cancellation policy | https://vaultscope.de/legal/cancellation
---

# Ordering

## Place an order

1. Select [New service](https://vaultscope.de/dashboard/new) in the dashboard.
2. Choose what you want to run: an app, a game server, a dedicated server or storage. Sizes that are too small for an app are not offered.
3. Fill in the details, for example a name, the app's settings, hardware options or an operating system.
4. Check the price, any one-time setup fee and VAT under **Your order**.
5. Tick both boxes: you accept the Terms of Service, Hosting Terms and Cancellation Policy, and you ask for provisioning to start before the 14-day withdrawal period ends.
6. Select **Continue to payment** and pay. Nothing is charged if nothing is due today.

Every service can be cancelled at the end of each period.

## Billing terms

| Term | Months | API value |
|---|---|---|
| Monthly | 1 | `monthly` |
| Quarterly | 3 | `quarterly` |
| Semiannual | 6 | `semiannually` |
| Annual | 12 | `annually` |
| Triennial | 36 | `triennially` |

Terms longer than monthly are offered only for configurable dedicated servers where enabled.

## Discount codes and trials

Select **I have a discount code** and enter it. The new price is shown before you pay; an invalid code is rejected.

Each account can have one free trial. The order page shows how long it lasts and what the plan costs afterwards. If you cancel before the trial ends, you pay nothing.

## Questions after payment

Some products need more details, for example how to partition the drives. The order page tells you beforehand what we will ask. After payment the service shows **Waiting for your reply**, and setup starts once you have answered. A choice that costs extra shows its price and is billed on a separate invoice.

## Partner offers

Ordering through a partner link (`vaultscope.de/ps/...`) applies the partner's campaign; ordering in the dashboard does not. A campaign can change trial length or storage, and the regular renewal price is always shown. OCD campaigns may be limited to one app, and most can be used once per account. Some include the [Domain Add-On](../ocd/domains.md#what-is-included) for 1 to 12 months. That grant ends with the period or when you delete the app, and never replaces an add-on you pay for.

## Track your order

A new order appears under **Services** straight away and shows its current step.

| You see | Meaning |
|---|---|
| Being set up | We are preparing the service. Apps, game servers and storage usually take a few minutes |
| Ready within 7 business days | A dedicated server is being prepared |
| Waiting for your reply | We need an answer from you |
| Running | The service is yours to use |
| The installation failed | Reinstall it under **Settings**, or contact support |

We also email you when it is ready. The invoice is under **Billing**.

## Take over a service

If somebody hands a service over to you, enter their code under **New service**. See [Hand over a service](../account/sharing.md#hand-over-a-service).

## Ordering with the API or an assistant

API keys cannot pay. A paid order returns a checkout link for you to open; free and trial orders start immediately. See [Orders through the API](../api/orders.md).
