---
id: agy-tools-trim-mcp-and-hooks
tool: agy-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Vypni nevyužité MCP servery a kontroly přesuň do hooks.json"
---
# Disable unused MCP servers and offload checks to hooks.json

**What it fixes**: Unused MCP servers add their tools to every session, and asking the LLM to run repetitive lint checks burns agent turns.

**In Czech**: Nepotřebné MCP servery vypni přes agy mcp disable (platí globálně) a deterministické kontroly přesuň do .agents/hooks.json místo dalších kol agenta.

**Why it works**: agy mcp disable turns a server off in the global ~/.gemini/config/mcp_config.json, so in every project. MCP tools load lazily by default: the prompt lists their names, not full schemas, unless a tool is eager. PostToolUse and PreToolUse handlers in .agents/hooks.json run shell scripts deterministically, and a failing hook is ignored.

**Do this**

1. List configured servers with agy mcp list and disable those you do not need; it applies to all projects, so re-enable with agy mcp enable. Keep repo-only servers in .agents/mcp_config.json.
2. Put fast linters, formatters, or command guards in .agents/hooks.json. A guard must exit 0 and print a deny decision; a crash or timeout does not block.
3. Keep hook timeouts short (e.g., 10s) so tool loops stay responsive.

```text
agy mcp list
agy mcp disable <unused-server>
# disable is global; turn it back on with:
agy mcp enable <unused-server>
```

**What it costs you**: Hooks execute local shell scripts automatically; review .agents/hooks.json in cloned repos first.

**How to verify it worked**: Check /mcp to confirm the server is disabled and verify hooks run in PostToolUse.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: MCP](https://antigravity.google/docs/mcp), tier A, accessed 2026-12-27
- [Antigravity docs: Hooks](https://antigravity.google/docs/hooks), tier A, accessed 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-27
