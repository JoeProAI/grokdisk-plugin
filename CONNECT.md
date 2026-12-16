# GrokDisk

Save a decision in Cursor. Recall it from Codex or Claude Code in a fresh conversation. Keep your agents’ own memory and choose what goes on your shared disk.

**Access requires an existing disk or invite.** [Request an invite by email](mailto:joe@joepro.ai?subject=GrokDisk%20invite%20request&body=Please%20send%20me%20a%20GrokDisk%20invite.%20I%20use%20) · [My disk](https://grokdisk.com/me) · [Install in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522grokdisk%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fgrokdisk.com%252Fmcp%2522%257D)

An invite request opens an email draft. Include only the client you use. Never post your invite, keys or private work in a GitHub issue.

## Connect one client

Choose one method per client. Direct MCP connects to the hosted service. The Codex and Claude plugins also include a handoff skill. Cursor has its own optional hooks. These are repository installs, separate from official directory listings.

### Codex CLI

For an existing account, use this from any folder with a current Codex CLI.

```sh
codex mcp add grokdisk --url https://grokdisk.com/mcp
codex mcp login grokdisk
codex mcp list
```

If the first command completes sign in, skip the login command. For a plugin install instead, run these from the root of this checkout.

```sh
codex plugin marketplace add .
codex plugin add grokdisk@joepro
codex mcp login grokdisk
```

Restart Codex. Verify the grokdisk server is enabled. The browser must authorize the disk before a save can succeed. To uninstall the plugin use `codex plugin remove grokdisk@joepro`. For a direct install use `codex mcp remove grokdisk`.

### Claude Code

```sh
claude mcp add --transport http grokdisk https://grokdisk.com/mcp
```

Open Claude Code and choose grokdisk in `/mcp` to sign in. Alternatively run `claude plugin marketplace add .` then `claude plugin install grokdisk@joepro` from this checkout.

### VS Code

[Review the server in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522grokdisk%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fgrokdisk.com%252Fmcp%2522%257D) or merge [this configuration](vscode/mcp.json) into the servers object of your MCP settings. Review the address and sign in when prompted.

### Cursor

For direct access, merge the grokdisk entry from [mcp.json](mcp.json) into your Cursor MCP settings. Keep other entries. For Cursor with Node hooks, follow [the Cursor instructions](README.md#install-in-cursor).

## Check a real handoff

Open [connect.html](connect.html) locally for two fresh check prompts. It runs offline. Alternatively choose a unique label and a random value yourself.

1. Ask the first agent to save that label and value to GrokDisk.
2. In a fresh session on a second client connected to the same disk, ask it to recall only the label. Keep the value out of that conversation.
3. Check the tool response and compare the value. A client being enabled does not prove it saved a memory. Review the check in [My disk](https://grokdisk.com/me) and remove just that item when done.

If the disk is empty, check sign in, disk selection and write access. Settings control automatic saving. No agent needs your invite pasted into chat.

