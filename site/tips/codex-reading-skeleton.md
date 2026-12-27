---
id: codex-reading-skeleton
tool: codex-cli
category: reading-strategy
evidence: REPORTED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Před full readem zmapuj symboly"
---
# Map symbols before full reads

**What it fixes**: Broad reads enlarge cached and uncached input even when most files are irrelevant.

**In Czech**: Nech Codex nejdřív najít soubory, signatury, importy a reference, teprve potom celé implementace.

**Why it works**: The idea is that a staged search narrows the evidence set before full contents enter the loop. This is an untested heuristic.

**Do this**

1. Map likely symbols.
2. Open only the defining and calling files.
3. Expand when tests or dynamic behavior show missing context.

```text
First map candidate paths, symbols, imports, and callers. Open full bodies only for justified candidates.
```

**What it costs you**: The staged prompt itself can add turns.; Dynamic code can defeat symbol maps.

**How to verify it worked**: Compare correct completion, input, cached input, and number of tool calls against a broad-read prompt.

**Savings evidence**: unquantified; Untested heuristic. The cited page only documents the JSON usage events needed to measure it.

**Quality gate**: not_applicable

**Sources**

- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), tier A, accessed 2026-08-21
