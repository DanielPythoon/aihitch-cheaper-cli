---
id: cc-output-concise
tool: claude-code
category: output-discipline
evidence: VERIFIED
applies_from: ">=2.1.237 for built-in Concise style; /output-style command needs 2.1.269+"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Žádej stručný výstup, ale měř celou smyčku"
---
# Ask for concise output, but benchmark the whole loop

**What it fixes**: Output caps are often advertised as automatic savings without measuring agent behavior.

**In Czech**: Krátká finální odpověď pomůže jen tehdy, když nevyvolá další hledání nebo retry.

**Why it works**: The Concise style and explicit answer contracts influence output, but agent-loop variance can dominate.

**Do this**

1. Specify the fields the answer must contain.
2. Use the Concise output style for suitable sessions.
3. Measure total output, tool turns, cost, and correctness.

```text
/output-style Concise
```

**What it costs you**: Terse answers can omit reasoning needed for review.

**How to verify it worked**: Repeat one fixed task three times with and without the constraint; compare the complete session, not final prose length.

**Savings evidence**: benchmarked; Three Sonnet runs per variant; all correct. Dollar median fell 34.3%, but output tokens and turns increased, so the hypothesis did not hold cleanly.

**Quality gate**: complete

**Anti-pattern caught**: Counting only the visible final answer hid higher median output and more turns in the constrained variant.

**Sources**

- [Adapt Claude Code to uses beyond software engineering](https://code.claude.com/docs/en/output-styles), tier A, accessed 2026-12-27
