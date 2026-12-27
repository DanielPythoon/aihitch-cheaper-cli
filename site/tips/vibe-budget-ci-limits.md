---
id: vibe-budget-ci-limits
tool: mistral-vibe
category: cost-guardrails
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Každý běh v CI omez čtyřmi limity"
---
# Put four limits on every headless run

**What it fixes**: An unattended agent can loop through tool calls and subagents for as long as the model keeps asking.

**In Czech**: --max-turns, --max-tokens, --max-price a --time-limit zastaví běh vibe -p, který se rozjel. Zastavený běh končí kódem 3.

**Why it works**: Token and price limits cover the root session and its subagents. They are soft: no further call starts once the limit is reached, but calls already admitted finish.

**Do this**

1. Set all four limits in the CI step.
2. Treat exit code 3 as unfinished work, not as success.
3. Set the limits from measured runs, with headroom.

```text
vibe -p 'fix the failing test' --trust --max-turns 30 --max-tokens 800000 --max-price 1.50 --time-limit 900 --output-dir out
```

**What it costs you**: A tight limit throws away a nearly finished run.; Price limits work only with priced models.

**How to verify it worked**: Run with a very low --max-turns and confirm exit code 3 and outcome turn_limit in out/export.json.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), tier A, accessed 2026-12-27
