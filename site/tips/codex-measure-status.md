---
id: codex-measure-status
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 2 min
savings: unquantified
risk: low
origin: seed
title_cs: "Kontroluj /status dřív, než tě překvapí limity"
---
# Check /status before limits surprise you

**What it fixes**: API pricing and included-plan limits are different economic systems.

**In Czech**: U subscription optimalizuj zbývající kapacitu, ne fiktivní cenu každého turnu.

**Why it works**: Codex exposes remaining limits in /status; API-key use follows token pricing instead.

**Do this**

1. Record whether the session uses ChatGPT credits or an API key.
2. Capture /status before and after the benchmark block.
3. Do not convert subscription tokens to a fake invoice cost.

```text
/status
```

**What it costs you**: The status view shows capacity, not which prompt or tool caused the consumption.

**How to verify it worked**: Confirm the limit window and billing mode displayed match the account actually in use.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-08-21
