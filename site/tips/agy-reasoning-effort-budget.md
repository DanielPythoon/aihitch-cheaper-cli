---
id: agy-reasoning-effort-budget
tool: agy-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav --effort v agy podle složitosti úkolu"
---
# Scale --effort to task complexity in agy

**What it fixes**: High or max reasoning on simple formatting, renames, or file lookups wastes thinking tokens and slows down vibe-coding.

**In Czech**: Pro jednorázovou práci použij --effort při startu, aby mechanické úpravy nepálily hluboký thinking budget. /effort v session uloží úroveň jako výchozí.

**Why it works**: --effort sets the reasoning level for the current invocation only. /effort <level> also saves the level as the default for future sessions. The levels depend on the model (only some offer xhigh or max), and neither applies to Orchestrator.

**Do this**

1. Launch deterministic edits with agy --effort low.
2. Reserve high, or xhigh and max where the model offers them, for multi-file debugging and architecture.
3. After using /effort, set the level back: the choice is saved.

```text
agy --effort low -i "Format and add types to utils.ts"
```

**What it costs you**: Too low effort on tricky bugs can cause extra retry turns.

**How to verify it worked**: Compare response latency and /usage quota drain between --effort low and --effort high on the same lookup.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-27
- [Antigravity docs: Choose a model](https://antigravity.google/docs/models), tier A, accessed 2026-12-27
- [Antigravity docs: Effort command](https://antigravity.google/docs/cli/commands/effort), tier A, accessed 2026-12-27
