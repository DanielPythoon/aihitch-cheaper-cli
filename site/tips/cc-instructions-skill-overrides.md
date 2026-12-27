---
id: cc-instructions-skill-overrides
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Málo používané skilly sbal přes skillOverrides"
---
# Collapse rarely used skills with skillOverrides

**What it fixes**: Every turn carries the descriptions of skills that are almost never used.

**In Czech**: name-only vyřadí popis skillu z výpisu. user-invocable-only ho před Claudem skryje, ale lomítkový příkaz zůstane.

**Why it works**: skillOverrides changes what Claude sees without editing SKILL.md; values are on, name-only, user-invocable-only and off.

**Do this**

1. Set manual workflows to user-invocable-only.
2. Set rare helpers to name-only.
3. The /skills menu writes the same setting.

```text
{
  "skillOverrides": {
    "deploy": "user-invocable-only",
    "legacy-context": "name-only"
  }
}
```

**What it costs you**: Claude is less likely to pick a skill it sees without a description.

**How to verify it worked**: Compare the skills line of /context in a new session.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), tier A, accessed 2026-12-27
- [Extend Claude with skills](https://code.claude.com/docs/en/skills), tier A, accessed 2026-12-27
