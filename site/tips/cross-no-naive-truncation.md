---
id: cross-no-naive-truncation
tool: cross-tool
category: cache-economics
evidence: VERIFIED
applies_from: "Study published 2026-07; rechecked 2026-12-27"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nezaměňuj méně raw tokenů za nižší cenu"
---
# Do not equate fewer raw tokens with lower cost

**What it fixes**: Token reducers are often evaluated on bytes removed rather than billed traffic and task accuracy.

**In Czech**: Komprese může zničit cache reuse nebo důkazy a zvýšit retry, i když tool output klesne.

**Why it works**: A paired end-to-end study (2,848 analyzed runs) found that a 38% cut in raw tool output came with 6.8% higher billed cost, and with lower patch success on its SWE-bench Go subset.

**Do this**

1. Preserve stable prefixes and decisive evidence.
2. Measure billed cache writes/reads and retries.
3. Reject reducers that fail the correctness rubric.

```text
Before enabling a reducer, benchmark three accepted runs and report cache creation, cache reads, total output, retries, and correctness.
```

**What it costs you**: Selective filtering remains useful when it preserves causal evidence and cache structure.

**How to verify it worked**: Reproduce on your repository; do not generalize the paper's percentages beyond its 103 tasks and seven repositories.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Naive truncation achieved fewer raw tokens but higher paired billed cost in the cited study.

**Sources**

- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), tier B, accessed 2026-12-27
