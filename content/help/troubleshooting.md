---
related: help/support, mcp/troubleshooting, api/errors
ref: Status page | https://status.vaultscope.de/status/vs
---

# Troubleshooting

## Sign-in

| Problem | Solution |
|---|---|
| Lost the phone with your authenticator | [Use a recovery code](../account/account-and-security.md#lost-your-authenticator) |
| No recovery codes either | Email [support@vaultscope.de](mailto:support@vaultscope.de) from your account address |
| Confirmation link expired | Request a new one under Dashboard → Account and check the spam folder |
| OCD Panel will not sign you in | Confirm your email address first |

## Apps and domains

| Problem | Cause and solution |
|---|---|
| Own domain will not verify | A record is missing or not propagated, a proxy hides the CNAME, or the Domain Add-On is not active. See [DNS records](../ocd/domains.md#dns-records-for-your-own-domain) |
| Saving variables is rejected | A [reserved name](../ocd/overview.md#reserved-variable-names) or more than 64 variables |
| New value has no effect | Restart the app |
| App stops shortly after starting | Usually a missing variable; read Container Logs |
| Cannot add another subdomain | The included one is used; remove one or add the Domain Add-On |
| Cannot connect to a game server | See [game server problems](../game-servers/game-servers.md#common-problems) |

## Servers and SFTP

| Problem | Cause and solution |
|---|---|
| SFTP refused or times out | Use port 2022, not 22. If it still fails, try the [web client](https://sftp.vaultscope.de/web/client); if that works, check your client settings |
| SFTP password rejected for an app or game server | These use your SFTP password from Account → Security and the host `fsn1.ocd.vaultscope.de`, not your storage login |
| VPS: locked out by the firewall | Use the browser console |
| Dedicated server does not boot | Open an IPMI/KVM session to reach GRUB or the BIOS, or boot a rescue ISO |

## API and assistants

| Problem | Cause and solution |
|---|---|
| `401` | Key missing, mistyped, revoked or expired |
| `403` | See [403 messages](../api/errors.md#403-messages) |
| `402` when ordering | Expected: keys cannot pay. Open `checkout_url` |
