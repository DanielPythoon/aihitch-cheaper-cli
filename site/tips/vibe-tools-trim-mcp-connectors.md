---
id: vibe-tools-trim-mcp-connectors
tool: mistral-vibe
category: tool-layer
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni nepoužívané konektory a MCP nástroje"
---
# Disable unused connectors and MCP tools

**What it fixes**: Ready connectors are enabled by default and widen the tool surface.

**In Czech**: enable_connectors = false vypne konektory Mistralu. disabled a disabled_tools skryjí server nebo jednotlivý nástroj.

**Why it works**: Connectors are discovered automatically with a Mistral provider and key. MCP tools are found through tool search, so names cost less than full definitions, but unused servers still add risk and noise.

**Do this**

1. Turn connectors off for local coding work.
2. Disable unused MCP servers or their tools.
3. Add a short prompt to the servers you keep.

```text
enable_connectors = false

[[mcp_servers]]
name = "tracker"
transport = "http"
url = "https://mcp.example.com"
disabled_tools = ["delete_issue"]
```

**What it costs you**: The agent cannot reach what you switched off.

**How to verify it worked**: Run /mcp and check which servers and tools are active.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
