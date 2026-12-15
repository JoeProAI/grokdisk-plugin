# GrokDisk

Save a decision in Cursor. Recall it from Codex or Claude Code in a fresh conversation. Keep your agents’ own memory and choose what goes on your shared disk.

**Access requires an existing disk or invite.** [Request an invite by email](mailto:joe@joepro.ai?subject=GrokDisk%20invite%20request&body=Please%20send%20me%20a%20GrokDisk%20invite.%20I%20use%20) · [My disk](https://grokdisk.com/me) · [Install in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522grokdisk%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fgrokdisk.com%252Fmcp%2522%257D)

An invite request opens an email draft. Include only the client you use. Never post your invite, keys or private work in a GitHub issue.

## Agent discovery

[Agent guide](llms.txt) · [Remote MCP registry metadata](server.json)

Clients can discover the OAuth connection through the hosted endpoint. A person approves each connection. This repository does not install anything in the background.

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

For direct access, merge the grokdisk entry from [mcp.json](mcp.json) into your Cursor MCP settings. Keep other entries. For the Cursor plugin with Node hooks, use the original installation instructions below instead.

## Check a real handoff

Open [connect.html](connect.html) locally for two fresh check prompts. It runs offline. Alternatively choose a unique label and a random value yourself.

1. Ask the first agent to save that label and value to GrokDisk.
2. In a fresh session on a second client connected to the same disk, ask it to recall only the label. Keep the value out of that conversation.
3. Check the tool response and compare the value. A client being enabled does not prove it saved a memory. Review the check in [My disk](https://grokdisk.com/me) and remove just that item when done.

If the disk is empty, check sign in, disk selection and write access. Settings control automatic saving. No agent needs your invite pasted into chat.

## Cursor plugin reference


Once the plugin is listed, search for **grokdisk** in the Cursor Marketplace and install it. Until then, copy this directory to `~/.cursor/plugins/local/grokdisk` and reload Cursor. Official Cursor plugin submission is separate.

## Connect your disk

1. Open **Customize** in Cursor and connect the **grokdisk** MCP server.
2. Cursor opens the grokdisk sign-in page. Sign in and tap **Allow**. The connection uses OAuth.
3. Manage Auto-remember under **Settings** in **My disk**. Reconnect to load the updated setting.

Signups are invite-only. Get an invite and manage your disk at [grokdisk.com](https://grokdisk.com).

Grok Bot users connecting directly to `https://grokdisk.com/mcp` can find **Copy Grok Bot auto-remember setup** on the same Settings page.

The Cursor hooks use Node and remind the agent to capture lasting facts at the end of a turn. Auto-remember must be On for automatic saves. The reminder runs at most once per conversation, if the agent has yet to save with `remember` or `capture`.

## Privacy

Memories stay on your disk. In **My disk**, you can review and forget memories, download files, and download a 7-day activity CSV. An authorized client with the backup scope can export live content with `GET /v1/export`. When Auto-remember is Off, the plugin saves only when you explicitly ask.

Keep secrets, tokens, keys, and personal contact or payment info out of memories.

## Tools

| Tool | What it does |
| --- | --- |
| `recall` | Search memory. |
| `context_pack` | Get a short brief of current facts and supporting memories. |
| `remember` | Save a short, self-contained memory. |
| `capture` | Save unsaved lasting facts at task end. |
| `save_file` | Save a small requested file (up to 96 KB decoded). Use **My disk** for larger files. |
| `forget` | Remove a stored item. |
| `delta` | Get changes after a cursor. |
| `open_my_disk` | Get a link to your disk. |
| `list_my_bots` | List connections and their access modes. |
| `set_bot_access` | Change a connection's access on request to On, Read-only, or Off. |
| `share` | Copy a memory to another disk. Available for connections with access beyond a single disk. |

## Support

[grokdisk.com](https://grokdisk.com) · [Docs](https://docs.grokdisk.com) · [Privacy](https://grokdisk.com/privacy) · [Terms](https://grokdisk.com/terms)

## License

[MIT](LICENSE)
