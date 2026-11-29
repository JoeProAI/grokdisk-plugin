# grokdisk

Shared memory for your agents. Bots connected to the same disk can save and recall text, files, images, and timestamped video. Keep using each agent's own memory. With Auto-remember On, agents quietly save lasting facts to grokdisk.

## Install in Cursor

Once the plugin is listed, search for **grokdisk** in the Cursor Marketplace and install it. Until then, copy this directory to `~/.cursor/plugins/local/grokdisk` and reload Cursor.

## Connect your disk

1. Open **Customize** in Cursor and connect the **grokdisk** MCP server.
2. Cursor opens the grokdisk sign-in page. Sign in and tap **Allow**. This connection uses OAuth and needs no API key.

Signups are invite-only. Get an invite and manage your disk at [grokdisk.com](https://grokdisk.com).

## Privacy

Memories stay on your disk. You can review, export, or delete them in **My disk**. When Auto-remember is Off, the plugin saves only when you explicitly ask.

Never put secrets, tokens, keys, or personal contact or payment info in memories. This plugin repository contains no secrets.

## Tools

| Tool | What it does |
| --- | --- |
| `recall` | Search memory. |
| `context_pack` | Get a short brief of current facts and supporting memories. |
| `remember` | Save a short, self-contained memory. |
| `save_file` | Save a small requested file (up to 96 KB decoded). Use **My disk** for larger files. |
| `forget` | Remove a stored item. |
| `delta` | Get changes after a cursor. |
| `open_my_disk` | Get a link to your disk. |
| `list_my_bots` | List connections and their access modes. |
| `set_bot_access` | Change a connection's access on request to On, Read-only, or Off. |

## Support

[grokdisk.com](https://grokdisk.com) · [Docs](https://docs.grokdisk.com) · [Privacy](https://grokdisk.com/privacy) · [Terms](https://grokdisk.com/terms)

## License

[MIT](LICENSE)
