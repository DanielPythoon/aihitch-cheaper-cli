---
id: cc-context-audit
tool: claude-code
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 2 min
savings: unquantified
risk: low
origin: seed
title_cs: "Nejdřív změř obsah contextu"
---
# Inspect context before optimizing

**What it fixes**: Generic token tips target the wrong layer when the real cause is one large MCP schema or imported instruction file.

**In Czech**: /context ukáže, jestli okno spotřebovávají instrukce, tools, soubory, nebo historie.

**Why it works**: The context inspector reports the active composition rather than an estimated cause.

**Do this**

1. Run /context at session start.
2. Repeat after tool loading and before compaction.
3. Change only the largest avoidable category.

```text
/context
```

**What it costs you**: The snapshot diagnoses context but does not reduce it; interpreting the largest category still requires task judgment.

**How to verify it worked**: Capture before/after context snapshots and confirm the intended category shrank.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-08-21
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
