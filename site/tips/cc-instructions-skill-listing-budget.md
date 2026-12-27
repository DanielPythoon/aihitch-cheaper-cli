---
id: cc-instructions-skill-listing-budget
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Zastropuj výpis skillů"
---
# Cap the skill listing

**What it fixes**: Plugins add many long descriptions that sit in every request.

**In Czech**: skillListingBudgetFraction (výchozí 0,01) a skillListingMaxDescChars omezují, kolik kontextu zabere seznam skillů.

**Why it works**: When the listing is over its share of the window, names stay and descriptions of the least used skills are dropped.

**Do this**

1. Run /doctor to see the listing size.
2. Lower the per-skill character cap before lowering the fraction.
3. Remove unused plugins first.

```text
{
  "skillListingBudgetFraction": 0.005,
  "skillListingMaxDescChars": 200
}
```

**What it costs you**: Cut descriptions make automatic skill selection worse.

**How to verify it worked**: Run /doctor and /context before and after.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), tier A, accessed 2026-12-27
- [Extend Claude with skills](https://code.claude.com/docs/en/skills), tier A, accessed 2026-12-27
