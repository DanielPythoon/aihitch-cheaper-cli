---
id: copilot-routing-model-effort-early
tool: copilot-cli
category: model-routing
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Model a effort vyber ještě před začátkem práce"
---
# Pick model and effort before the work starts

**What it fixes**: A top model at high effort for routine work, then a switch halfway that pays for the whole prefix again.

**In Czech**: Změna modelu, effortu, velikosti kontextu nebo nástrojů uprostřed session zahodí cache.

**Why it works**: GitHub documents that another model cannot reuse the cache and that changing reasoning effort, context size or enabled tools and MCP servers invalidates it. The changelog notes exceptions for effort on some newer models.

**Do this**

1. Choose with --model and --effort at start.
2. Keep the default context window unless the task needs long context.
3. Switch models between tasks, not inside one.

```text
copilot --effort=low
# inside: /model
```

**What it costs you**: A cheaper model or lower effort may need a second attempt.

**How to verify it worked**: The status line shows the model; /usage lists tokens per model.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Optimizing your AI usage in GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage), tier A, accessed 2026-12-28
- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
