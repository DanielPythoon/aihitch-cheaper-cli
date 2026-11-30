---
id: cc-instructions-lean-claude-md
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž CLAUDE.md stručný a faktický"
---
# Keep CLAUDE.md factual and lean

**What it fixes**: A large always-on instruction file is paid for and attended to on every session.

**In Czech**: Celý soubor se načítá při startu; postupy a duplikovaná dokumentace patří jinam.

**Why it works**: Claude Code loads CLAUDE.md into context; official guidance targets fewer than 200 lines.

**Do this**

1. Keep stable commands, conventions, and non-obvious constraints.
2. Delete prose Claude can infer from the repo.
3. Move repeatable procedures into skills.

```text
wc -l CLAUDE.md
# Then run /doctor inside Claude Code.
```

**What it costs you**: Over-pruning can cause expensive rediscovery or incorrect edits.

**How to verify it worked**: Run /context and /doctor, then verify every remaining line changes agent behavior.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Contradictions resolved**

- A controlled study found curated repository instructions reduced runtime and output tokens; the target is concise, useful instructions, not no instructions.

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
- [Manage Claude's memory](https://code.claude.com/docs/en/memory), tier A, accessed 2026-08-21
- [Extend Claude with skills](https://code.claude.com/docs/en/skills), tier A, accessed 2026-08-21
