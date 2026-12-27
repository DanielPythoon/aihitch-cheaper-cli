---
id: vibe-context-inspect-clear
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Nejdřív /context, pak /compact nebo /clear"
---
# Look at /context, then /compact or /clear

**What it fixes**: Old, unrelated history is re-read on every turn.

**In Czech**: /context ukáže, co plní okno. Po fázi /compact, mezi nesouvisejícími úkoly /clear.

**Why it works**: /compact replaces history with a summary inside the same session; /clear starts a new conversation that follows the current config again.

**Do this**

1. Run /context before deciding.
2. Write open decisions to a handoff file.
3. Use /clear for a new task and /compact inside one.

```text
/context
/compact
/clear
```

**What it costs you**: Unwritten decisions are lost after /clear.

**How to verify it worked**: Compare the /context gauge before and after.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
