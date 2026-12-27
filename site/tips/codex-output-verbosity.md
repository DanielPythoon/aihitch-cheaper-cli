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
title_cs: "Než nastavíš model_verbosity, zkontroluj výchozí hodnotu"
---
# Check model_verbosity before you set it

**What it fixes**: Long explanations after every change are output tokens you pay for and then re-read as input.

**In Czech**: model_verbosity řídí délku textových odpovědí, ale skoro všechny modely v katalogu 0.180.0 už mají výchozí low.

**Why it works**: The key maps to the text.verbosity request parameter; values are low, medium and high.

**Do this**

1. Check default_verbosity of your model with codex debug models --bundled.
2. If it is already low, setting low changes nothing.
3. Set medium or high only when you need more explanation.

```text
codex debug models --bundled | jq '.models[] | {slug, default_verbosity}'

# only if your model defaults higher: ~/.codex/quiet.config.toml
model_verbosity = "low"

codex --profile quiet
```

**What it costs you**: Short answers can leave out caveats.

**How to verify it worked**: Compare output tokens of one fixed task with codex exec --json.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
- [Codex shipped model catalog (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/models-manager/models.json), tier A, accessed 2026-12-27
