---
id: copilot-delegation-subagent-models
tool: copilot-cli
category: delegation
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Subagentům dej levnější model a hlídej /fleet"
---
# Give subagents a cheaper model and watch /fleet

**What it fixes**: Parallel agents multiply model calls on the model of the main session.

**In Czech**: Subagenti běží ve vlastních session a /fleet může spotřebovat víc AI kreditů.

**Why it works**: /subagents sets the default and per-agent models. Subagents do not inherit the main conversation. Concurrency and depth limits depend on the plan; the documentation lists different defaults in two places, so set your own values.

**Do this**

1. Open /subagents and pick a small default model.
2. Set subagents.maxConcurrency and maxDepth lower.
3. Use /fleet only for really independent parts.

```text
{
  "subagents": {
    "maxConcurrency": 2,
    "maxDepth": 1
  }
}
```

**What it costs you**: Slower with less parallelism, and a small model may miss things. The settings apply only to usage-based billing plans.

**How to verify it worked**: Check /tasks during the run and the per-model totals in /usage after it.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
- [Optimizing your AI usage in GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage), tier A, accessed 2026-12-28
