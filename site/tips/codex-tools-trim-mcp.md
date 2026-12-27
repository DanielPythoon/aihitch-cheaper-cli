---
id: codex-tools-trim-mcp
tool: codex-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž MCP sadu Codexu specifickou pro úkol"
---
# Keep the Codex MCP set task-specific

**What it fixes**: Global integrations tax local code tasks and can encourage unnecessary external calls.

**In Czech**: Každý připojený server rozšiřuje výběr tools a může přidávat instrukce dřív, než je potřeba.

**Why it works**: Codex pricing guidance explicitly recommends fewer MCP servers for longer limits.

**Do this**

1. Inventory configured servers.
2. Keep only those required by this workflow/profile.
3. Benchmark with identical prompts and tool availability documented.

```text
# ~/.codex/fast.config.toml
# SERVER_NAME: a server already defined in config.toml
[mcp_servers.SERVER_NAME]
enabled = false

# launch
codex --profile fast
```

**What it costs you**: Removing a server can move work into manual steps.

**How to verify it worked**: Inspect the enabled tools at session start and ensure required workflows still work.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-12-27
