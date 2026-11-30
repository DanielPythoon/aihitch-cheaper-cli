---
id: cc-delegation-isolate-verbose
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Ukecaný research izoluj v subagentovi"
---
# Isolate verbose research in a subagent

**What it fixes**: Long exploratory reads pollute the implementation conversation even when most candidates are rejected.

**In Czech**: Do parent contextu vrať kompaktní balíček důkazů, ne celou stopu hledání.

**Why it works**: Subagents have separate context windows and send a result back to the parent.

**Do this**

1. Give the worker one bounded research question.
2. Require paths, line numbers, and uncertainty.
3. Return a short finding, not a transcript.

```text
Search read-only. Return at most 10 evidence bullets with path:line citations, uncertainty, and one recommendation.
```

**What it costs you**: The worker still pays for its own context.; Over-compressed handoffs can hide counterevidence.

**How to verify it worked**: Check the parent /context and verify the evidence is sufficient to reproduce the conclusion.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-08-21
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
