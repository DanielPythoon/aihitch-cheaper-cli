---
id: cc-reading-skeleton
tool: claude-code
category: reading-strategy
evidence: REPORTED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Před detailem implementace čti strukturu"
---
# Read structure before implementation detail

**What it fixes**: Full-file reads multiply context in unfamiliar large repositories.

**In Czech**: Začni cestami, signaturami, importy a callers; těla si vyžádej až podle potřeby.

**Why it works**: Structural evidence narrows the set of implementation bodies that can affect the answer.

**Do this**

1. List candidate paths.
2. Inspect definitions and call sites.
3. Read complete bodies only for the final candidate set.

```text
Map relevant files, exported symbols, and callers first. Read complete bodies only for candidates you can justify.
```

**What it costs you**: Dynamic dispatch and metaprogramming can hide dependencies.

**How to verify it worked**: Sample missed dependencies and compare correctness against a full-read baseline.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Contradictions resolved**

- Naive tool-output reduction has increased billed cost in a large observational study; skeleton reads must be quality-checked.

**Sources**

- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), tier B, accessed 2026-08-21
