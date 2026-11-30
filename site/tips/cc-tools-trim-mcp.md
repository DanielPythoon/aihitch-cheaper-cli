---
id: cc-tools-trim-mcp
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Odpoj MCP servery, které úkol nepotřebuje"
---
# Remove MCP servers the task does not need

**What it fixes**: A global tool catalog taxes repository-only work and increases tool-selection ambiguity.

**In Czech**: I odložené servery přidávají názvy a instrukce; always-loaded definice ještě víc.

**Why it works**: A strict empty MCP config removes external server metadata for a controlled run.

**Do this**

1. Run /mcp and identify servers unused for the task.
2. Disable them at the narrowest scope.
3. Keep Tool Search enabled for those that remain.

```text
claude -p 'YOUR FIXED TASK' --strict-mcp-config --mcp-config '{"mcpServers":{}}' --output-format json
```

**What it costs you**: Unavailable integrations may force manual work or make the task impossible.

**How to verify it worked**: Compare /context and three fixed JSON runs; then restore any server required for correctness.

**Savings evidence**: benchmarked; Three one-turn Haiku runs, default local MCP setup versus strict empty config; 71.8% lower median, but cache state produced a wide baseline range.

**Quality gate**: complete

**Sources**

- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), tier A, accessed 2026-08-21
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-08-21
