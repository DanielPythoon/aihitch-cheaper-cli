---
id: codex-output-verbosity
tool: codex-cli
category: output-control
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Pro stručnou práci sniž model_verbosity"
---
# Lower model_verbosity for terse work

**What it fixes**: Long explanations after every change are output tokens you pay for and then re-read as input.

**In Czech**: model_verbosity = low říká novějším modelům, ať odpovídají kratším textem.

**Why it works**: The key maps to the text.verbosity request parameter; values are low, medium and high.

**Do this**

1. Set it in a profile for routine work.
2. Keep medium when you need the reasoning explained.

```text
# ~/.codex/quiet.config.toml
model_verbosity = "low"

codex --profile quiet
```

**What it costs you**: Short answers can leave out caveats.

**How to verify it worked**: Compare output tokens of one fixed task with codex exec --json.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
