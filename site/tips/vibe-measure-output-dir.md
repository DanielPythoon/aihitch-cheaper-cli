---
id: vibe-measure-output-dir
tool: mistral-vibe
category: measurement
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Každý běh exportuj přes --output-dir"
---
# Export every run with --output-dir

**What it fixes**: Without a record per run you cannot tell whether a change saved anything.

**In Czech**: export.json zapíše spotřebu tokenů, cenu, počet volání modelu, důvod ukončení i platnou konfiguraci, včetně subagentů.

**Why it works**: On every exit vibe -p writes export.json and a copy of the session journal into the directory.

**Do this**

1. Use one directory per run.
2. Compare at least three baseline and three changed runs.
3. Keep the exports out of public repositories: they contain your session.

```text
vibe -p 'fixed task' --trust --output-dir runs/baseline-1
```

**What it costs you**: The journal can contain source code and command output.

**How to verify it worked**: Open runs/baseline-1/export.json and check usage, cost_usd, steps and outcome.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), tier A, accessed 2026-12-27
- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), tier A, accessed 2026-12-27
