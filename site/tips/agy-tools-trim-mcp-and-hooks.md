---
id: agy-tools-trim-mcp-and-hooks
tool: agy-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni nevyužité MCP servery a kontroly přesuň do hooks.json"
---
# Disable unused MCP servers and offload checks to hooks.json

**What it fixes**: Every active MCP schema eats customization budget, and asking the LLM to run repetitive lint checks burns agent turns.

**In Czech**: Odpoj nepotřebné MCP servery přes agy mcp disable a deterministické kontroly přesuň do .agents/hooks.json místo dalších kol agenta.

**Why it works**: agy mcp disable silences unused servers; PostToolUse and PreToolUse handlers in .agents/hooks.json run shell scripts deterministically.

**Do this**

1. List configured servers with agy mcp list and disable servers unused in this repo.
2. Put fast linters, formatters, or command guards in .agents/hooks.json.
3. Keep hook timeouts short (e.g., 10s) so tool loops stay responsive.

```text
agy mcp list
agy mcp disable <unused-server>
```

**What it costs you**: Hooks execute local shell scripts automatically; review .agents/hooks.json in cloned repos first.

**How to verify it worked**: Check /context to confirm removed MCP tool schemas disappeared and verify hooks run in PostToolUse.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: MCP](https://antigravity.google/docs/mcp), tier A, accessed 2026-11-29
- [Antigravity docs: Hooks](https://antigravity.google/docs/hooks), tier A, accessed 2026-11-29
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-11-29
