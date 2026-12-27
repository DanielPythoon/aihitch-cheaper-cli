---
id: vibe-delegation-explore-with-rg
tool: mistral-vibe
category: delegation
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: medium
origin: new
title_cs: "Vestavěný explore nahraď vlastním s rg"
---
# Replace the built-in explore agent with one that has rg

**What it fixes**: A search for one symbol reads many whole files into context.

**In Czech**: Vestavěný subagent explore nemá shell, text hledá čtením souborů. Vlastní explore.toml může hledat přes rg.

**Why it works**: A subagent file named explore.toml replaces the built-in one. Its enabled_tools only narrow the tools of the session, and shell calls still follow your approval rules.

**Do this**

1. Create the file in ~/.vibe/agents or .vibe/agents of a trusted project.
2. Allow bash and read_file only.
3. Make sure rg runs without approval in headless runs, or add it to the shell allowlist.

```text
# ~/.vibe/agents/explore.toml
agent_type = "subagent"
description = "Read-only repository search with rg. Returns paths and line numbers."
enabled_tools = ["bash", "read_file"]
instructions = "Search with rg first, then read only the matching ranges. Never edit."
```

**What it costs you**: A shell is a wider permission than file reading.; "Never edit" in the instructions is a request, not an enforced restriction.

**How to verify it worked**: Ask for a symbol and check in the subagent view that it calls rg instead of reading file after file.

**Savings evidence**: unquantified; The file loads in 3.2.9 and the built-in toolset was read in the source; savings were not measured.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe source: built-in agents (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/agents/models.py), tier A, accessed 2026-12-27
