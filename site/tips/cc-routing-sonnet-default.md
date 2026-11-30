---
id: cc-routing-sonnet-default
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Běžnou implementaci začínej na Sonnetu"
---
# Start ordinary implementation on Sonnet

**What it fixes**: Using the strongest model by habit spends more on routine edits, tests, and repository navigation.

**In Czech**: Opus si nech na práci, kde jeho schopnosti skutečně zvýší šanci na správný výsledek.

**Why it works**: Model choice changes both token price and often the amount of reasoning performed.

**Do this**

1. Begin bounded implementation on Sonnet.
2. Escalate after evidence of ambiguity, failed diagnosis, or architecture risk.
3. Record escalation reasons in benchmarks.

```text
claude --model sonnet
```

**What it costs you**: A failed cheap attempt plus an Opus retry can cost more than starting on Opus.

**How to verify it worked**: Run the same accepted task on both models and compare cost per correct completion, not one turn.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-08-21
