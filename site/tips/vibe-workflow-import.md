---
id: vibe-workflow-import
tool: mistral-vibe
category: workflow
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastavení z Claude Code nebo Codexu přenes přes /vibe:import"
---
# Bring your Claude Code or Codex setup over with /vibe:import

**What it fixes**: Rewriting rules by hand loses the ones that kept token use low.

**In Czech**: Vestavěný skill převede instrukce, skilly, subagenty, příkazy, hooky a MCP servery z jiných CLI.

**Why it works**: The skill scans the other tool's folders, proposes a translation and writes what you approve.

**Do this**

1. Run it in the project.
2. Approve only what the project needs: everything imported adds to the prompt.

```text
/vibe:import
```

**What it costs you**: The import itself is a model task and costs tokens.

**How to verify it worked**: Start a new session and compare /context with an empty setup.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 import skill](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/import/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), tier A, accessed 2026-12-27
