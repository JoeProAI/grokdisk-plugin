# grokdisk

Share text, files, images, and timestamped video across your agents. Keep using each agent's own memory and quietly save lasting facts to grokdisk when Auto-remember is On.

## Start here

[Connect Codex, Claude Code, VS Code or Cursor](CONNECT.md) · [Request a personal invite](mailto:joe@joepro.ai?subject=GrokDisk%20invite%20request) · [My disk](https://grokdisk.com/me)

Try a real handoff. Save a decision with one agent and ask a second one why you made it. Download this repository and open [connect.html](connect.html) locally to compare the answers using a fresh random check. The page never receives your credentials or connects to your account.

## Install in Cursor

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
