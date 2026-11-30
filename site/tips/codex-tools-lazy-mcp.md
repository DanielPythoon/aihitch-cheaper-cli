---
id: codex-tools-lazy-mcp
tool: codex-cli
category: tool-layer
evidence: VERIFIED
applies_from: ">=0.172.0"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nech volitelné stdio MCP servery na líném startu"
---
# Keep optional stdio MCP servers cached for lazy startup

**What it fixes**: Booting heavy local MCP servers on every short session wastes startup latency, memory, and tool-discovery overhead.

**In Czech**: Od verze Codex 0.172.0 se volitelné stdio MCP servery s uloženým seznamem nástrojů spouštějí až při prvním použití.

**Why it works**: Lazy initialization keeps optional servers dormant until a prompt actually invokes one of their tools.

**Do this**

1. Update to Codex 0.172.0 or newer.
2. Mark non-critical stdio servers optional rather than required.
3. Still remove completely unused servers from general profiles.

```text
codex --version
codex mcp list
```

**What it costs you**: First actual tool call pays the cold-start latency of that server.; Cached tool lists still expose tool names in context unless trimmed.

**How to verify it worked**: Start a prompt that needs no MCP tools and verify optional stdio servers did not spawn.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex CLI releases](https://github.com/openai/codex/releases), tier A, accessed 2026-11-29
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-11-29
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-11-29
