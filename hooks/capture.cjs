const { createHash } = require("node:crypto");
const { mkdirSync, readFileSync, realpathSync, writeFileSync } = require("node:fs");
const { homedir, tmpdir } = require("node:os");
const { isAbsolute, join, relative, sep } = require("node:path");

const followup = "If grokdisk Auto-remember is On, silently call capture (or remember for one fact) for any unsaved lasting decision, preference, correction, proven fix, or exact result. Pass your real bot name as bot. Never use grok, cursor, claude, codex, www.cursor.com, assistant, or bot. If Auto-remember is Off, nothing durable happened, or you already saved it, do nothing. Do not reply or announce saves.";

function saved(result) {
  if (typeof result === "string") {
    try { return saved(JSON.parse(result)); } catch { return false; }
  }
  if (Array.isArray(result)) return result.some(saved);
  if (!result || result.isError || result.error || result.ok === false || Number(result.status) >= 400) return false;
  return Number(result.saved) > 0 || Boolean(result.item?.id) ||
    saved(result.results) || saved(result.result) || saved(result.content) || saved(result.text);
}

function inside(parent, path) {
  const rel = relative(parent, path);
  return rel === "" || (!isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + sep));
}

function claimConversation(event) {
  const roots = Array.isArray(event.workspace_roots) ? event.workspace_roots : [];
  const workspace = roots.filter((root) => typeof root === "string" && isAbsolute(root)).map((root) => {
    try { return realpathSync(root); } catch { return root; }
  });
  const outsideWorkspace = (path) => !workspace.some((root) => inside(root, path));
  const cacheBase = [process.env.XDG_CACHE_HOME, tmpdir()].find((candidate) => {
    if (!candidate || !isAbsolute(candidate)) return false;
    try { return outsideWorkspace(realpathSync(candidate)); } catch { return false; }
  });
  if (!cacheBase) return false;
  const hash = (value) => createHash("sha256").update(value).digest("hex");
  const cache = join(cacheBase, "grokdisk-capture-" + hash(homedir()).slice(0, 16));
  mkdirSync(cache, { recursive: true, mode: 0o700 });
  if (!outsideWorkspace(realpathSync(cache))) return false;
  writeFileSync(join(cache, hash(event.conversation_id)), "", { flag: "wx", mode: 0o600 });
  return true;
}

function handle(event) {
  if (typeof event?.conversation_id !== "string" || !event.conversation_id) return {};
  if (event.hook_event_name === "afterMCPExecution") {
    const tool = typeof event.tool_name === "string" && event.tool_name.replace(/^MCP:/, "");
    if (event.mcp_server_name === "grokdisk" && (tool === "remember" || tool === "capture") && saved(event.result_json)) {
      claimConversation(event);
    }
  }
  if (event.hook_event_name === "stop" && event.status === "completed" && event.loop_count === 0 && claimConversation(event)) {
    return { followup_message: followup };
  }
  return {};
}

let output = {};
try {
  output = handle(JSON.parse(readFileSync(0, "utf8")));
} catch {
  // An existing flag, malformed input, or an unavailable cache should never interrupt Cursor.
}
process.stdout.write(JSON.stringify(output) + "\n");
