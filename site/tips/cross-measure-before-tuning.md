---
id: cross-measure-before-tuning
tool: cross-tool
category: measurement
evidence: VERIFIED
applies_from: "Cross-tool 2026-11-29"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: new
title_cs: "Nejdřív měř, pak ladi"
---
# Measure before you tune

**What it fixes**: Settings are changed on a hunch and nobody knows whether cost went down or quality did.

**In Czech**: Použij /context v Claude Code a Vibe, codex debug prompt-input v Codexu a porovnávej hotové úkoly, ne jednotlivé tahy.

**Why it works**: Each tool exposes what fills the prompt; run exports add token counts, but codex exec --json reports no cost.

**Do this**

1. Record a baseline.
2. Change one thing.
3. Run at least three times each way and check the result, not only the number.

```text
Claude Code: /context
Codex: codex debug prompt-input hi | wc -c
Vibe: vibe -p 'task' --output-dir out
```

**What it costs you**: No material trade-off beyond verification time was identified.

**How to verify it worked**: Keep the numbers next to the config change that produced them.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
- [Codex source: debug prompt-input (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/main.rs), tier A, accessed 2026-12-27
- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), tier A, accessed 2026-12-27
