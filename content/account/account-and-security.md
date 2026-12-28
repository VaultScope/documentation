---
related: account/ssh-keys, api/keys, help/faq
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
5. Open the confirmation email and follow the link. It is valid for a limited time; you can request a new one under **Account**.

If you came from a partner page (`vaultscope.de/ps/...`), complete the order from that page. Otherwise the partner's trial, preset app or add-ons are not applied.

## Sign in

Go to [vaultscope.de/login](https://vaultscope.de/login). With two-factor authentication on, you are also asked for a 6-digit code or a recovery code. A passkey replaces email, password and code.

## Forgot your password

1. On the [sign-in page](https://vaultscope.de/login) select **Forgot password?** and enter your email address.
2. Open the link in the email. It is valid for 1 hour.
3. Set a new password (8 to 72 characters). All devices are signed out; two-factor authentication stays on.

## Your account pages

| Page | What you do there |
|---|---|
| [Details](https://vaultscope.de/dashboard/profile) | Username, name, address, VAT ID, email address, customer number, language and design, Discord, data export, account deletion |
| [Security](https://vaultscope.de/dashboard/profile/mfa) | Password, two-factor authentication, passkeys, SFTP password for apps and game servers |
| [Devices](https://vaultscope.de/dashboard/profile/sessions) | Where you are signed in |
| [SSH keys](https://vaultscope.de/dashboard/profile/keys) | [SSH keys and start scripts](ssh-keys.md) for servers and storage |

Your username is shown with your posts in the [forum](../help/forum.md), instead of your name.

## Change your password

Under **Security**. This signs out all your other devices and also changes your OCD Panel sign-in.

## Change your email address

1. Under **Details**, change the email address and confirm with your password.
2. Open the link we send to the new address. It is valid for 1 hour.

From then on the new address applies, and you sign in again on every device.

## Two-factor authentication

Works with any TOTP app, for example Aegis, 2FAS, Bitwarden or Google Authenticator.

1. Open **Security** and select **Set up** next to **Two-factor authentication**.
2. Scan the QR code (or enter the key) and confirm with the code your app shows.
3. Save the recovery codes somewhere safe. Each one works once, and they are shown only this once.
4. Sign out and in again to check that it works.

## Passkeys

With a passkey you sign in by fingerprint, face or PIN, without email, password or code. It also works for the OCD Panel. Add one under **Security → Passkeys**. Your password and two-factor authentication remain as a fallback. If you lose a device, remove its passkey on the same page.

## Lost your authenticator

Sign in with a recovery code, turn two-factor authentication off (this needs your password plus a code or recovery code) and set it up again. With no recovery codes left, email [support@vaultscope.de](mailto:support@vaultscope.de) from your account's email address.

## Signed-in devices

**Devices** lists every browser that is signed in, with its last use, and any access by our support team. Sign out one device or all others. If you don't recognise one, sign it out and change your password. API keys and connected apps are not affected; end those under **API keys**.

## Keep your account safe

- If the [activity log](../getting-started/dashboard.md#activity-log) shows something you did not do: change your password, delete your API keys, revoke connected apps and [open a ticket](../help/support.md).
- API keys do not ask for a second factor when they are used. Give them the [fewest permissions](../api/keys.md#permissions) they need and an expiry date.
- API keys can never change your password, two-factor authentication or other keys.

## Export your data

Under **Details → Your data**, select **Request**. You receive a ZIP file with everything stored for your account by email within a few minutes. Passwords are not included.

## Close your account

Select **Delete account** under **Details** and enter your password. This works once all your services have ended. Your account and personal data are deleted immediately, including your OCD Panel account.

- Open invoices still have to be paid, and invoices are kept for as long as the law requires.
- Your forum posts remain, without your username.
