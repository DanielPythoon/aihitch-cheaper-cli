---
id: cc-workflow-plan-complex
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Plánuj jen tam, kde plán brání předělávání"
---
# Plan only when planning prevents rework

**What it fixes**: Habitual plan-execute handoffs duplicate reading and context for trivial tasks.

**In Czech**: Samostatný plán se vyplatí u nejasné práce s mnoha vazbami, ne u každé one-file změny.

**Why it works**: Planning consumes tokens but can avoid implementation retries when constraints are genuinely unclear.

**Do this**

1. Plan migrations, architecture changes, and risky multi-file edits.
2. Execute bounded obvious changes directly.
3. Measure total attempts to accepted result.

```text
Before editing, list only unresolved decisions and high-risk dependencies. If none exist, implement directly.
```

**What it costs you**: Skipping planning on high-coupling work can create far more expensive rework.

**How to verify it worked**: Compare accepted-result cost and rework rate across a representative task set.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
