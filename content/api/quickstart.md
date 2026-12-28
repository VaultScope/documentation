---
related: api/keys, api/tutorials, api/reference
ref: OpenAPI specification | https://api.vaultscope.de/api/openapi/storefront.json
ref: Dashboard: API keys | https://vaultscope.de/dashboard/api
---

# REST API

Automate VaultScope with HTTPS and JSON.

## First request

1. [Create a key](keys.md#create-a-key) with the **Read only** preset and copy it. It is shown once.
2. Ask the API what the key may do:

::: tabs
== curl
```bash
export VAULTSCOPE_API_KEY="vs_live_..."
curl -s https://api.vaultscope.de/api/storefront/api-keys/self \
  -H "Authorization: Bearer $VAULTSCOPE_API_KEY"
```

== PowerShell
```powershell
$env:VAULTSCOPE_API_KEY = "vs_live_..."
Invoke-RestMethod https://api.vaultscope.de/api/storefront/api-keys/self `
  -Headers @{ Authorization = "Bearer $env:VAULTSCOPE_API_KEY" }
```

== JavaScript
```javascript
const res = await fetch('https://api.vaultscope.de/api/storefront/api-keys/self', {
  headers: { Authorization: `Bearer ${process.env.VAULTSCOPE_API_KEY}` },
});
console.log(await res.json());
```

== Python
```python
import os, requests

r = requests.get(
    "https://api.vaultscope.de/api/storefront/api-keys/self",
    headers={"Authorization": f"Bearer {os.environ['VAULTSCOPE_API_KEY']}"},
)
print(r.json())
```
:::

The response:

```json
{
  "auth_type": "api_key",
  "id": "5b0f…",
  "name": "reporting",
  "scopes": ["account:read", "billing:read", "ocd:read", "services:read", "tickets:read"],
  "permissions": ["account:read", "billing:read", "ocd:read", "services:read", "tickets:read"],
  "channels": ["api", "mcp"],
  "expires_at": "2027-03-08T00:00:00Z"
}
```

## Conventions

| Topic | Rule |
|---|---|
| Base URL | `https://api.vaultscope.de/api/storefront` |
| Authentication | `Authorization: Bearer vs_live_…` |
| Headers | `Authorization` on every call, `Content-Type: application/json` when writing; [full list](reference.md#request-headers) |
| Format | JSON bodies. IDs are UUIDs, times ISO 8601 in UTC, amounts EUR |
| Errors | Non-2xx status with `{"error": "…"}`; see [Errors and limits](errors.md) |
| Rate limit | 120 requests per minute per IP address, then `429` |
| OpenAPI | [api.vaultscope.de/api/openapi/storefront.json](https://api.vaultscope.de/api/openapi/storefront.json) lists every endpoint a key can call; `x-required-permission` names the permission |

## What keys cannot do

Create or revoke keys, change profile, password or 2FA, read service passwords, open IPMI or consoles, reset database passwords, or charge a card. These need a browser login.
