---
related: mcp/setup, mcp/tools, api/connected-apps
ref: Model Context Protocol | https://modelcontextprotocol.io
ref: Dashboard: API keys | https://vaultscope.de/dashboard/api
---

# AI assistants (MCP)

The Model Context Protocol (MCP) lets an AI assistant use VaultScope as a tool: look up apps and prices, check services, read logs, deploy apps and file tickets, within the permissions you give it.

| Setting | Value |
|---|---|
| Endpoint | `https://mcp.vaultscope.dev/mcp` |
| Transport | Streamable HTTP |
| Discovery | `https://mcp.vaultscope.dev/.well-known/mcp.json` |
| Authentication | Sign-in in the browser, or `Authorization: Bearer vs_live_…` |

Without signing in, the assistant can only use the public catalog tools. Once you have [connected it](../api/connected-apps.md), it acts on your account. It never pays: paid orders come back as a checkout link for you to open.

## Connect

[Set up your assistant](setup.md) covers Claude Code, Codex, Antigravity, Gemini CLI, Claude Desktop, Cursor, VS Code and other clients.

## Security

- You choose what the assistant may do when you connect it. Every call is checked against these [permissions](../api/keys.md#permissions); the assistant cannot exceed them.
- You can limit it to some services, and turn on [Ask me first](../api/connected-apps.md#be-asked-first), so that deleting, cancelling, reinstalling, ordering and paying need your approval in the dashboard.
- Never available: payments, key management, profile, password and 2FA changes, service passwords, IPMI and consoles, database password resets.
- Stopping, killing, cancelling, reinstalling and changing variables require confirmation.
- An MCP-only key works only through the hosted server; copied into a script, it is refused.
- Clients also see MCP hints that mark tools which change things as destructive.
- The assistant cannot save a redacted placeholder over a real value.
- Key changes and actions appear in your activity log. Connect each assistant and machine separately, and revoke its access when you stop using it.
- Passwords and credentials are removed from what the assistant receives. OCD variable values are redacted unless the key has `ocd:manage`.
- Logs, ticket replies and web pages can contain text that tries to instruct the assistant. Keep keys narrow and read confirmation requests before approving.
- Do not switch on "auto approve" or "trust" options for tools that change things.

## Run the server yourself

The server is open source and also runs locally over stdio:

```bash
VAULTSCOPE_API_URL=https://api.vaultscope.de/api VAULTSCOPE_TOKEN=vs_live_... node dist/cli.js
```

It then calls the REST API directly, so the key needs the **REST API** channel.
