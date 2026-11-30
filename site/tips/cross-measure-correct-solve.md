---
id: cross-measure-correct-solve
tool: cross-tool
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238 and Codex CLI 0.149.0"
verified: 2026-08-21
effort: 30 min
savings: unquantified
risk: low
origin: new
title_cs: "Optimalizuj cenu za správně vyřešený úkol"
---
# Optimize cost per correct solve

**What it fixes**: Token screenshots reward short runs even when they fail acceptance tests.

**In Czech**: Počítej retry, review i chybné odpovědi; levnější turn nemusí znamenat levnější výsledek.

**Why it works**: A fixed rubric makes quality part of the denominator and prevents false savings.

**Do this**

1. Freeze task, fixture, version, and configuration.
2. Run baseline and variant at least three times.
3. Publish median, range, cache fields, and correctness.

```text
Report: accepted runs / total runs; median and min-max input, cached input, output, reasoning, cost or plan credits.
```

**What it costs you**: A proper benchmark consumes time and paid or limited capacity.; A fixed fixture may not generalize to production repositories.

**How to verify it worked**: Have a second checker apply the same acceptance rubric without knowing the variant.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), tier B, accessed 2026-08-21
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), tier A, accessed 2026-08-21
