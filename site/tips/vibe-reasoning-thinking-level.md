---
id: vibe-reasoning-thinking-level
tool: mistral-vibe
category: reasoning-budget
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Úroveň uvažování nastavuj podle úlohy"
---
# Set the thinking level per task

**What it fixes**: Reasoning tokens are output tokens, so a high level on routine edits pays for thought nobody needs.

**In Czech**: /thinking nebo /effort v session a --thinking u nového běhu sníží uvažování u mechanické práce.

**Why it works**: The level is a model setting; /thinking <level> in a session is saved, while --thinking applies to one new session and is not saved. A custom agent that sets thinking in its file overrides the picker.

**Do this**

1. Use low for lookups, renames and formatting.
2. Raise it for diagnosis and design.
3. Use --thinking for one-off and CI runs.

```text
vibe --thinking low
# in a session:
/thinking low
```

**What it costs you**: Low reasoning can stop a diagnosis too early.; The levels on offer depend on the model.

**How to verify it worked**: Compare output tokens of the same task at two levels and check that both results pass.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
