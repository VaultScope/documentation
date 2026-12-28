---
related: mcp/overview, api/errors, help/support
ref: Status page | https://status.vaultscope.de/status/vs
---

# MCP troubleshooting

| Problem | What to do |
|---|---|
| The server does not appear | Restart the client completely; check the file path and that the JSON or TOML is valid |
| Only catalog tools work | You are not signed in. Sign in from the client (`/mcp` in Claude Code, `codex mcp login vaultscope` for Codex). With a key: check that the variable is set in the shell that started the client |
| The browser does not open for signing in | The client cannot sign in. Use [a key](setup.md#connect-with-a-key) |
| It worked before and now asks to sign in again | The access has ended or was revoked. Check **Connected apps** under [API keys](https://vaultscope.de/dashboard/api) |
| A tool answers with an approval link | [Ask me first](../api/connected-apps.md#be-asked-first) is on. Allow the request, then let the assistant try again |
| "not enabled for MCP" | The key has only the REST API channel. Create one with the MCP channel |
| "restricted to the VaultScope MCP server" | An MCP-only key is being used directly, for example by a locally run server |
| A tool reports a missing permission | Connect again and allow that [permission](../api/keys.md#permissions), or create a key that has it |
| Order returns a link instead of ordering | Expected: open the link and pay |
| The assistant will not stop or reinstall something | These need your confirmation; say clearly that you confirm |
| `429` errors | More than 120 requests per minute from your address; wait and retry |

To test the key without any assistant, call the API with an API-channel key: see [REST API](../api/quickstart.md#first-request).
