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
| Confirmation link expired | Request a new one under **Account** and check the spam folder |
| OCD Panel will not sign you in | Confirm your email address first |

## Apps and domains

| Problem | Cause and solution |
|---|---|
| Own domain will not verify | A record is missing or not propagated, a proxy hides the CNAME, or the Domain Add-On is not active. See [DNS records](../ocd/domains.md#dns-records-for-your-own-domain) |
| Saving variables through the API is rejected | A [reserved name](../ocd/overview.md#reserved-variable-names) or a setting the app does not have. [Variables of your own](../ocd/overview.md#variables-of-your-own) have their own address |
| New value has no effect | Restart the app |
| App stops shortly after starting | Usually a missing setting; read **Logs** |
| The app broke after an update | [Restore the backup](../ocd/backups.md#restore-a-backup) from before |
| All backup slots are used | Delete one, or [copy it to a storage](../ocd/backups.md#keep-a-second-copy) first |
| Cannot add another subdomain | The included one is used; remove one or add the Domain Add-On |
| Cannot connect to a game server | See [game server problems](../game-servers/game-servers.md#common-problems) |

## Servers and SFTP

| Problem | Cause and solution |
|---|---|
| SFTP refused or times out | Use port 2022, not 22. If it still fails, try the [web client](https://sftp.vaultscope.de/web/client); if that works, check your client settings |
| SFTP password rejected for an app or game server | These use your SFTP password from Account → Security and the host `fsn1.ocd.vaultscope.de`, not your storage login |
| VPS: locked out by the firewall | See [Locked out](../servers/firewalls.md#locked-out) |
| Dedicated server does not boot | Use the [rescue system or KVM](../servers/dedicated.md#the-server-does-not-start) |

## API and assistants

| Problem | Cause and solution |
|---|---|
| `401` | Key missing, mistyped, revoked or expired |
| `403` | See [403 messages](../api/errors.md#403-messages) |
| `402` when ordering | Expected: keys cannot pay. Open `checkout_url` |
