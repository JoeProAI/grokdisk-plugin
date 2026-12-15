#!/bin/sh
set -eu
profile=$(mktemp -d)
trap 'rm -rf "$profile"' EXIT
export CODEX_HOME="$profile"
codex plugin marketplace add .
codex plugin add grokdisk@joepro
codex plugin list | grep -E 'grokdisk@joepro.*installed.*enabled'
codex mcp list --json | node --input-type=module -e '
import {readFileSync} from "node:fs"
import assert from "node:assert/strict"
const match=JSON.parse(readFileSync(0,"utf8")).find(s=>s.name==="grokdisk")
assert(match?.enabled)
assert.equal(match.transport.url,"https://grokdisk.com/mcp")
console.log("GrokDisk MCP configuration loaded. Authentication is separate.")
'
codex plugin remove grokdisk@joepro
