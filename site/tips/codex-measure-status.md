---
id: codex-measure-status
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0 (spending view needs 0.178.0+)"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: seed
title_cs: "Kontroluj /status dřív, než tě překvapí limity"
---
# Check /status before limits surprise you

**What it fixes**: API pricing and included-plan limits are different economic systems.

**In Czech**: U subscription optimalizuj zbývající kapacitu, ne fiktivní cenu každého turnu.

**Why it works**: Codex exposes remaining limits in /status; API-key use follows token pricing instead. On Plus, Pro and Business, ChatGPT and Codex can draw on one shared allowance (text chats on Instant do not count). Plus and standard Business have a five-hour and a weekly window; Pro and premium Business have a weekly window only. Since 0.178.0 /status also shows monthly spending for supported providers and gateways, with warnings at 70% and 85% of the spending limit.

**Do this**

1. Record whether the session uses ChatGPT credits or an API key.
2. Capture /status before and after the benchmark block.
3. Avoid other ChatGPT work on the same account while measuring, because it can use the same allowance.
4. Do not convert subscription tokens to a fake invoice cost.

```text
/status
```

**What it costs you**: The status view shows capacity, not which prompt or tool caused the consumption.

**How to verify it worked**: Confirm the limit window and billing mode displayed match the account actually in use.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-12-27
- [Understanding ChatGPT and Codex usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits), tier A, accessed 2026-12-27
- [Codex CLI 0.178.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.178.0), tier A, accessed 2026-12-27
