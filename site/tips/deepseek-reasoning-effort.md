---
id: deepseek-reasoning-effort
tool: deepseek
category: reasoning-budget
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž effort max z ukázkového nastavení DeepSeeku"
---
# Lower the max effort from the DeepSeek setup example

**What it fixes**: Copying the example makes every routine request think as deeply as possible.

**In Czech**: Ukázka DeepSeeku nastavuje CLAUDE_CODE_EFFORT_LEVEL=max, výchozí hodnota API je high.

**Why it works**: Thinking is on by default with effort high. The levels are low, high and max; on the Anthropic endpoint only output_config.effort applies and budget_tokens is ignored. Thinking tokens are output tokens.

**Do this**

1. Start routine work with low or high.
2. Use max only for hard diagnosis.
3. Check how the effort is mapped in the thinking mode guide.

```text
export CLAUDE_CODE_EFFORT_LEVEL=low
```

**What it costs you**: Low effort can miss subtle bugs and cost a retry.

**How to verify it worked**: Compare output tokens on the DeepSeek usage page for the same task at low and max.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), tier A, accessed 2026-12-28
- [DeepSeek API docs: Thinking mode](https://api-docs.deepseek.com/guides/thinking_mode), tier A, accessed 2026-12-28
- [DeepSeek API docs: Anthropic API](https://api-docs.deepseek.com/guides/anthropic_api), tier A, accessed 2026-12-28
