---
id: cc-routing-sonnet-default
tool: claude-code
category: model-routing
evidence: REPORTED
applies_from: "Claude Code 2.1.354+ for Sonnet 5.6 and Opus 5.6"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Na lehké, jasně ohraničené úlohy používej Sonnet"
---
# Use Sonnet for light, well-scoped tasks

**What it fixes**: Using the strongest model by habit spends more on routine edits, tests, and repository navigation.

**In Czech**: Oficiální průvodce náklady doporučuje Opus na většinu programování a složitou vícekrokovou práci a Sonnet na lehčí, jasně ohraničené úlohy.

**Why it works**: Model choice changes both token price and often the amount of reasoning performed. On the API, Sonnet 5.6 lists at 2 USD input and 10 USD output per million tokens, Opus 5.6 at 4 and 20 (checked 2026-12-27).

**Do this**

1. Switch to Sonnet for light, well-scoped tasks.
2. Keep or return to Opus for complex multi-step work, ambiguity, failed diagnosis, or architecture risk.
3. Record escalation reasons in benchmarks.

```text
claude --model sonnet
```

**What it costs you**: A failed cheap attempt plus an Opus retry can cost more than starting on Opus.

**How to verify it worked**: Run the same accepted task on both models and compare cost per correct completion, not one turn.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-12-27
- [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), tier A, accessed 2026-12-27
