---
id: cc-reading-targeted
tool: claude-code
category: reading-strategy
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Nejdřív hledej, potom otevři jen relevantní soubory"
---
# Search first, open only relevant files

**What it fixes**: Reading every source file creates large tool output before the target is even known.

**In Czech**: Úzká cesta grep-open může snížit cenu i počet tool turnů bez ztráty kvality.

**Why it works**: Search reduces the candidate set, so the model reads full content only where evidence points.

**Do this**

1. Search for domain terms, symbols, and error strings.
2. Read structure first: paths, signatures, imports and callers, then only the bodies you can justify.
3. Open the smallest matching files.
4. Expand only when the answer remains ambiguous.

```text
Use Grep to locate the relevant symbol, open only matching files, and do not read unrelated files.
```

**What it costs you**: Poor search terms can miss unconventional naming.; Dynamic dispatch and metaprogramming can hide dependencies.

**How to verify it worked**: Check that the answer cites the correct file and constants, then compare total cost and calls over three runs.

**Savings evidence**: benchmarked; Three Sonnet runs per variant on a 27-file fixture; 37.1% lower median cost and 5 versus 10 median turns; all correct. Cached-context totals were paradoxically higher, so do not market this as a raw-token reduction.

**Quality gate**: complete

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
