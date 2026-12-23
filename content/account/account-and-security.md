---
related: account/notifications, api/keys, help/faq
ref: Security settings | https://vaultscope.de/dashboard/profile/mfa
ref: Privacy policy | https://vaultscope.de/legal/privacy
---

# Account and security

## Create an account

Registration is open to private and business customers in the 27 EU member states.

1. Open [vaultscope.de/register](https://vaultscope.de/register).
2. Enter a username, your full name, email address and a password of at least 8 characters.
3. Choose your country, then start typing your street. Picking a suggestion fills in postal code and city.
4. Businesses: add the company name and EU VAT ID (for example `DE123456789`). You can also add them later.
5. Open the confirmation email and follow the link. It is valid for a limited time; you can request a new one under **Dashboard → Account**.

If you came from a partner page (`vaultscope.de/ps/...`), complete the order from that page. Otherwise the partner's trial, preset app or add-ons are not applied.

## Sign in

Go to [vaultscope.de/login](https://vaultscope.de/login). With two-factor authentication on, you are also asked for a 6-digit code or a recovery code. A passkey replaces email, password and code.

## Forgot your password

1. On the [sign-in page](https://vaultscope.de/login) select **Forgot password?** and enter your email address.
2. Open the link in the email. It is valid for 1 hour.
3. Set a new password (8 to 72 characters). All devices are signed out; two-factor authentication stays on.

## Change your password

Under **Security**. This also updates your OCD Panel sign-in.

## Your profile pages

| Page | What you do there |
|---|---|
| [Account](https://vaultscope.de/dashboard/profile) | Name, username, contact and billing details, VAT ID check |
| [Security](https://vaultscope.de/dashboard/profile/mfa) | Password, passkeys, two-factor authentication, SFTP password |
| [Billing](https://vaultscope.de/dashboard/profile/billing) | Open invoices, renewals, payments, invoice PDFs, invoice recipients |
| [Preferences](https://vaultscope.de/dashboard/profile/preferences) | Quick navigation shortcuts, linking Discord |
| [Activity](https://vaultscope.de/dashboard/profile/activity) | Sign-ins, billing events, service changes, domain actions, API key changes |
| [Privacy and data](https://vaultscope.de/dashboard/profile/privacy) | Export your data, close your account |

## Two-factor authentication

Works with any TOTP app, for example Ente Auth, Bitwarden, 1Password or Google Authenticator.

1. Open **Security** and select **Set up 2FA**.
2. Scan the QR code (or enter the secret) and confirm with the code your app shows.
3. Save the recovery codes somewhere safe. Each one works once.
4. Sign out and in again to check that it works.

## Passkeys

1. Open **Security → Passkeys** and select **Add passkey**.
2. Name it, confirm with your password, then confirm on your device.

"Sign in with a passkey" needs no email, password or code, and also works for the OCD Panel. Your password and 2FA remain as a fallback. If you lose a device, remove its passkey on the same page.

## Lost your authenticator

Sign in with a recovery code, turn 2FA off (this needs your password plus a code or recovery code) and set it up again. With no recovery codes left, email [support@vaultscope.de](mailto:support@vaultscope.de) from your account's email address.

## Keep your account safe

- If the activity log shows something you did not do: change your password, revoke all API keys and [open a ticket](../help/support.md).
- API keys bypass 2FA by design. Give them the [fewest permissions](../api/keys.md#permissions) they need and an expiry date.
- API keys can never change your password, 2FA or other keys.

## Export your data

Under **Privacy and data → Export your data** you receive a ZIP file with your profile, services, orders, invoices, tickets and activity.

## Close your account

Go to **Privacy and data → Close Account** and enter your current password. This works once every service is terminated. Open invoices do not block closing: they stay payable, and only the details needed to collect them, plus legally required invoices, are kept. Everything else is deleted, including your OCD Panel account.
