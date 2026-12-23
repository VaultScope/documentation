---
related: mcp/tutorial, mcp/troubleshooting, api/keys
ref: Claude Code: MCP | https://code.claude.com/docs/en/mcp
ref: Codex: MCP | https://developers.openai.com/codex/mcp
ref: Antigravity: MCP | https://antigravity.google/docs/mcp/
ref: Gemini CLI: MCP servers | https://geminicli.com/docs/tools/mcp-server/
---

# Set up your assistant

Create one API key, then pick your assistant below.

## 1. Create a key

1. Open [Dashboard → API](https://vaultscope.de/dashboard/api).
2. Name the key after the assistant, for example `codex-laptop`.
3. Start with **Read only** permissions. Add more only when a task needs them.
4. Select the **MCP** channel only.
5. Set an expiry, for example 90 days, and copy the key. It is shown once.

Most guides read the key from the environment variable `VAULTSCOPE_API_KEY`, so it stays out of config files:

::: tabs
== macOS and Linux
Add to `~/.bashrc` or `~/.zshrc`:

```bash
export VAULTSCOPE_API_KEY="vs_live_..."
```

== Windows PowerShell
Stores it for your user; open a new terminal afterwards:

```powershell
[Environment]::SetEnvironmentVariable('VAULTSCOPE_API_KEY', 'vs_live_...', 'User')
```
:::

## 2. Connect your assistant

:::: tabs
== Claude Code
1. Add the server. `--scope user` makes it available in every project. The shell inserts the key, which Claude Code then stores in its own configuration.

::: tabs
== macOS and Linux
```bash
claude mcp add --scope user --transport http vaultscope https://mcp.vaultscope.dev/mcp \
  --header "Authorization: Bearer $VAULTSCOPE_API_KEY"
```

== Windows PowerShell
```powershell
claude mcp add --scope user --transport http vaultscope https://mcp.vaultscope.dev/mcp --header "Authorization: Bearer $env:VAULTSCOPE_API_KEY"
```
:::

2. Check the connection with `claude mcp list`, or type `/mcp` in a session.
3. Ask: "Who am I on VaultScope?"

To share the setup with a team without sharing a key, commit a `.mcp.json` to the project. Each person sets their own variable:

```json
{
  "mcpServers": {
    "vaultscope": {
      "type": "http",
      "url": "https://mcp.vaultscope.dev/mcp",
      "headers": { "Authorization": "Bearer ${VAULTSCOPE_API_KEY}" }
    }
  }
}
```

Remove it with `claude mcp remove vaultscope`.

== Codex
**Add the server**

::: tabs
== Command
```bash
codex mcp add vaultscope --url https://mcp.vaultscope.dev/mcp --bearer-token-env-var VAULTSCOPE_API_KEY
```

Codex stores the name of the variable, not the key.

== Config file
Add to `~/.codex/config.toml` (Windows: `%USERPROFILE%\.codex\config.toml`):

```toml
[mcp_servers.vaultscope]
url = "https://mcp.vaultscope.dev/mcp"
bearer_token_env_var = "VAULTSCOPE_API_KEY"
```
:::

**Check**

1. Open a **new** terminal so the variable is set, and run `codex mcp list`.
2. Start `codex` and ask: "Use VaultScope and tell me who I am."

If authentication fails, the variable is usually missing in the shell that started Codex.

**Remove**

```bash
codex mcp remove vaultscope
```

== Antigravity
**Add the server**

Edit the global file, or the workspace file to limit the server to one project:

| Scope | File |
|---|---|
| All projects | `~/.gemini/config/mcp_config.json` |
| One workspace | `.agents/mcp_config.json` in the project |

Add the `vaultscope` entry. Remote servers use `serverUrl`:

```json
{
  "mcpServers": {
    "vaultscope": {
      "serverUrl": "https://mcp.vaultscope.dev/mcp",
      "headers": { "Authorization": "Bearer vs_live_..." }
    }
  }
}
```

> The key is stored in this file in plain text. Never commit a workspace file that contains it.

**Check**

Restart `agy`, then ask: "Who am I on VaultScope?"

Older Antigravity versions use a different file location. If the server does not appear, check the [Antigravity MCP documentation](https://antigravity.google/docs/mcp/) for your version.

**Remove**

Delete the `vaultscope` entry, or set `"disabled": true` in it.

== Gemini CLI
**Add the server**

Without `--scope user` the server is added to the current project only.

::: tabs
== macOS and Linux
```bash
gemini mcp add --scope user --transport http \
  --header "Authorization: Bearer $VAULTSCOPE_API_KEY" \
  vaultscope https://mcp.vaultscope.dev/mcp
```

== Windows PowerShell
```powershell
gemini mcp add --scope user --transport http --header "Authorization: Bearer $env:VAULTSCOPE_API_KEY" vaultscope https://mcp.vaultscope.dev/mcp
```

== Settings file
In `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "vaultscope": {
      "httpUrl": "https://mcp.vaultscope.dev/mcp",
      "headers": { "Authorization": "Bearer vs_live_..." }
    }
  }
}
```
:::

> All of these store the key in the settings file in plain text.

**Check**

Run `gemini mcp list`, or type `/mcp` in a session, then ask: "Who am I on VaultScope?"

Do not add `--trust`: it skips the confirmation before tool calls.

**Remove**

```bash
gemini mcp remove --scope user vaultscope
```

== Claude Desktop
Claude Desktop needs the `mcp-remote` bridge to send your key, which requires [Node.js](https://nodejs.org).

1. Open **Settings → Developer → Edit Config**.
2. Add:

```json
{
  "mcpServers": {
    "vaultscope": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.vaultscope.dev/mcp",
               "--header", "Authorization: Bearer ${VAULTSCOPE_API_KEY}"],
      "env": { "VAULTSCOPE_API_KEY": "vs_live_..." }
    }
  }
}
```

3. Quit Claude Desktop completely and start it again.

The key is stored in that file in plain text.

**claude.ai in the browser**

Custom connectors take a URL only. Adding `https://mcp.vaultscope.dev/mcp` gives you the public catalog tools; account tools need Claude Code or Claude Desktop.

== Cursor
Create `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "vaultscope": {
      "url": "https://mcp.vaultscope.dev/mcp",
      "headers": { "Authorization": "Bearer vs_live_..." }
    }
  }
}
```

The key is stored in plain text, so do not commit this file.

== VS Code
Create `.vscode/mcp.json`. VS Code asks for the key once and stores it securely:

```json
{
  "servers": {
    "vaultscope": {
      "type": "http",
      "url": "https://mcp.vaultscope.dev/mcp",
      "headers": { "Authorization": "Bearer ${input:vaultscope-key}" }
    }
  },
  "inputs": [
    { "id": "vaultscope-key", "type": "promptString", "description": "VaultScope API key", "password": true }
  ]
}
```

Open Copilot Chat in agent mode and ask: "Who am I on VaultScope?"

== Other clients
The client must support Streamable HTTP. Give it the URL `https://mcp.vaultscope.dev/mcp` and the header `Authorization: Bearer vs_live_…`.

If it only supports local (stdio) servers, use the bridge:

```bash
npx -y mcp-remote https://mcp.vaultscope.dev/mcp --header "Authorization: Bearer vs_live_..."
```

If it cannot send headers, only the public catalog tools work.
::::

## 3. Check it works

Ask the assistant: "Who am I on VaultScope?" It should name your account and list what the key may do. Then follow the [tutorial](tutorial.md), or see [troubleshooting](troubleshooting.md) if it cannot connect.
