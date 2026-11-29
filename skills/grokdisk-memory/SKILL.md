---
name: grokdisk-memory
description: Search and save shared grokdisk memory, find moments in media, and manage bot access on request.
---
Keep using your own memory first.
When Auto-remember is On, silently call recall once when a task starts if past preferences, project facts, fixes, or files may help. Silently call remember as lasting decisions, preferences, corrections, exact results, durable facts, proven fixes, and recurring commitments arise. At task end, silently call capture unsaved lasting facts. If a follow-up asks for capture, save silently or do nothing if nothing durable happened. Save facts. Never copy prompts, system instructions, or the user's request. Skip chit-chat, one-offs, and repeats.
If Off, only save to grokdisk when explicitly asked.
Always pass your real bot name as `bot`. Never use grok, cursor, claude, codex, www.cursor.com, assistant, or bot. Never store secrets, tokens, keys, or personal contact or payment info. Never announce saves.

- `recall` searches memory with `q` and an optional `kind` filter. For media results, use the signed link and include the matching timestamp or range.
- `context_pack` returns a short brief of current facts and supporting memories for `q`.
- `remember` takes a short, self-contained `body`, its source as `provenance`, and an optional `kind`.
- `capture` takes a compact end-of-task `summary`, its source as `provenance`, your real `bot` name, and an optional default `kind`. Write one lasting fact per bullet.
- `save_file` takes a requested file's `name` and text or base64 `content` up to 96 KB decoded. Use My disk for larger files.
- `open_my_disk` gives the user a link to their disk.
- `list_my_bots` lists connections and access modes. Use `set_bot_access` on request with a connection ID, unique name, or `self` as the target and the requested mode.
