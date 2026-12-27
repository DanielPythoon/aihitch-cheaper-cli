---
id: codex-routing-review-model
tool: codex-cli
category: model-routing
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: medium
origin: new
title_cs: "Pro /review nastav vlastní model"
---
# Run /review on its own model

**What it fixes**: A routine review runs on the frontier model you used for design.

**In Czech**: review_model určuje model pro /review. Bez něj reviduje model session.

**Why it works**: The review runs as a separate sub-agent with multi-agent tools off; review_model sets its model.

**Do this**

1. Set a mid-tier model.
2. Keep the strong model for security-relevant changes.

```text
# ~/.codex/config.toml
review_model = "gpt-6.1-terra"
```

**What it costs you**: A weaker reviewer misses subtle defects.

**How to verify it worked**: Run /review and check the model and usage of the run.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
- [Codex source: review.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/tasks/review.rs), tier A, accessed 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-12-27
