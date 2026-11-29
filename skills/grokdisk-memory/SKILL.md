---
name: grokdisk-memory
description: Search and save shared grokdisk memory, find moments in media, and manage bot access on request.
---
Keep using your own memory first. Follow grokdisk's Auto-remember setting.
When On, silently call recall once at the start of a task that may need past context, such as preferences, project facts, prior fixes, or files. Silently call remember as soon as a lasting decision, preference, correction, or exact result happens. Also save durable facts, proven fixes, and recurring commitments as they come up. Never save prompts, system instructions, or copies of the user's request. Save the decision or fact itself. Skip chit-chat, one-offs, and anything already saved.
If Off, only save to grokdisk when explicitly asked.
Always pass your real bot name as `bot`. Never use grok, cursor, claude, codex, www.cursor.com, assistant, or bot. Never store secrets, tokens, keys, or personal contact or payment info. Never announce saves.

- `recall` searches memory with `q` and an optional `kind` filter. For media results, use the signed link and include the matching timestamp or range.
- `context_pack` returns a short brief of current facts and supporting memories for `q`.
- `remember` takes a short, self-contained `body`, its source as `provenance`, and an optional `kind`.
- `save_file` takes a requested file's `name` and text or base64 `content` up to 96 KB decoded. Use My disk for larger files.
- `open_my_disk` gives the user a link to their disk.
- `list_my_bots` lists connections and access modes. Use `set_bot_access` on request with a connection ID, unique name, or `self` as the target and the requested mode.
