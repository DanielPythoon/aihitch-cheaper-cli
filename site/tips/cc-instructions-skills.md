---
id: cc-instructions-skills
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Postupy přesuň do skills na vyžádání"
---
# Move procedures into on-demand skills

**What it fixes**: Long deployment or review checklists in CLAUDE.md consume context during every task.

**In Czech**: Těla skills se načtou až při použití, takže specializované postupy nezatěžují ostatní session.

**Why it works**: Claude advertises skill metadata and loads the body only when the skill is used.

**Do this**

1. Extract one coherent procedure.
2. Give the skill a precise trigger description.
3. Keep its body concise and put large references behind explicit links.

```text
mkdir -p .claude/skills/release-check
$EDITOR .claude/skills/release-check/SKILL.md
```

**What it costs you**: Once invoked, the body remains in that session's context.

**How to verify it worked**: Start an unrelated session and use /context; invoke the skill and confirm its body appears only then.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Extend Claude with skills](https://code.claude.com/docs/en/skills), tier A, accessed 2026-08-21
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
