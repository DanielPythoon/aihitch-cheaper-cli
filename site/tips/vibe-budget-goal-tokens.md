---
id: vibe-budget-goal-tokens
tool: mistral-vibe
category: cost-guardrails
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Zastropuj rozpočet tokenů pro /goal"
---
# Cap the token budget of /goal

**What it fixes**: An autonomous goal without a budget keeps working until someone notices.

**In Czech**: max_goal_token_budget omezí, co smí /goal nastavit, a platí i pro cíl bez rozpočtu.

**Why it works**: Unset, any budget is allowed and a goal without one has none.

**Do this**

1. Set a ceiling you are willing to pay for.
2. Raise it per project only with a measured reason.

```text
max_goal_token_budget = 2000000
```

**What it costs you**: A long legitimate task stops early.

**How to verify it worked**: Create a goal without a budget and check that it reports this ceiling.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
