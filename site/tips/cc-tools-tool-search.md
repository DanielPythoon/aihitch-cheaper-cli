---
id: cc-tools-tool-search
tool: claude-code
category: tool-layer
evidence: REPORTED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Tool Search nech zapnutý"
---
# Leave Tool Search enabled

**What it fixes**: Disabling Tool Search appears simpler but can inject a large tool catalog into every request.

**In Czech**: Odložené definice MCP tools jsou obvykle levnější než načíst všechna schémata předem.

**Why it works**: Tool Search starts with names and server instructions, loading full definitions only when needed.

**Do this**

1. Keep ENABLE_TOOL_SEARCH at its default behavior.
2. Use alwaysLoad only for a tiny, frequently used set.
3. Inspect /context after connecting MCP servers.

```text
unset ENABLE_TOOL_SEARCH
```

**What it costs you**: A dynamically discovered tool may add one search step.

**How to verify it worked**: Run a one-turn fixed task with default behavior and ENABLE_TOOL_SEARCH=false; compare context and cost over three runs.

**Savings evidence**: benchmarked; Three one-turn Haiku runs per variant on Claude Code 2.1.237. Token traffic only: the dollar medians mixed cold and warm cache and are not a savings figure.

**Quality gate**: complete

**Anti-pattern caught**: ENABLE_TOOL_SEARCH=false loaded every definition up front; median context traffic more than doubled in the recorded runs.

**Sources**

- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), tier A, accessed 2026-12-27
