---
related: mcp/overview, api/errors, help/support
ref: Status page | https://status.vaultscope.de/status/vs
---

# MCP troubleshooting

| Problem | What to do |
|---|---|
| The server does not appear | Restart the client completely; check the file path and that the JSON or TOML is valid |
| Only catalog tools work | The `Authorization` header is not sent. Check that the variable is set in the shell that started the client |
| "not enabled for MCP" | The key has only the REST API channel. Create one with the MCP channel |
| "restricted to the VaultScope MCP server" | An MCP-only key is being used directly, for example by a locally run server |
| A tool reports a missing permission | Create a key with that [permission](../api/keys.md#permissions) and update the client |
| Order returns a link instead of ordering | Expected: open the link and pay |
| The assistant will not stop or reinstall something | These need your confirmation; say clearly that you confirm |
| `429` errors | More than 120 requests per minute from your address; wait and retry |

To test the key without any assistant, call the API with an API-channel key: see [REST API](../api/quickstart.md#first-request).
