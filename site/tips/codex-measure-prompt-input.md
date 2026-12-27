---
id: codex-measure-prompt-input
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0 (tested locally)"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Změř prompt bez volání modelu"
---
# Measure the prompt without calling a model

**What it fixes**: You tune instructions and skills without knowing what they add to every request.

**In Czech**: codex debug prompt-input vypíše vstup, který uvidí model, takže změnu konfigurace změříš zdarma.

**Why it works**: The command renders the input list locally. Its size changes with AGENTS.md, skills and agent settings.

**Do this**

1. Save the output size before a change.
2. Change one thing and compare.
3. Tool definitions and instructions are both in the list.

```text
codex debug prompt-input hi | wc -c
```

**What it costs you**: No material trade-off beyond verification time was identified.

**How to verify it worked**: Temporarily move AGENTS.md away and confirm the number drops.

**Savings evidence**: unquantified; On 0.174.0 with an empty CODEX_HOME, a 400-line AGENTS.md raised the output from 68,190 to 99,593 bytes. Bytes, not tokens or cost.

**Quality gate**: not_applicable

**Sources**

- [Codex source: debug prompt-input (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/main.rs), tier A, accessed 2026-12-27
