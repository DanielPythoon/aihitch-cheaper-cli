---
id: deepseek-routing-model-mapping
tool: deepseek
category: model-routing
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Hlídej mapování opus na Pro na Anthropic endpointu DeepSeeku"
---
# Watch the opus to Pro mapping on the DeepSeek Anthropic endpoint

**What it fixes**: A subagent or setting that still names an Opus model quietly moves work to the more expensive model.

**In Czech**: Požadavky na modely claude-opus běží na deepseek-v4-pro a účtují se cenou Pro.

**Why it works**: The endpoint maps claude-opus* to deepseek-v4-pro and claude-haiku or claude-sonnet to deepseek-flash. On 2026-12-28 the listed off-peak output price per million tokens was 0.6 USD for Flash and 1.98 USD for Pro.

**Do this**

1. Set ANTHROPIC_DEFAULT_OPUS_MODEL to deepseek-flash[1m] as DeepSeek shows.
2. Search agent definitions for model: opus.
3. Choose deepseek-v4-pro on purpose for hard problems.

```text
grep -rn "model: *opus" .claude ~/.claude/agents
```

**What it costs you**: Flash may need more attempts than Pro on hard tasks. Prices can change.

**How to verify it worked**: The DeepSeek usage page lists only the models you expect.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [DeepSeek API docs: Anthropic API](https://api-docs.deepseek.com/guides/anthropic_api), tier A, accessed 2026-12-28
- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), tier A, accessed 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), tier A, accessed 2026-12-28
