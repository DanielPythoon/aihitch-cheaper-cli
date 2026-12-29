---
id: copilot-measure-usage-context
tool: copilot-cli
category: measurement
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zjisti, kam mizí kredity a kontext v Copilotu"
---
# See where Copilot credits and context go

**What it fixes**: The spend stays invisible until the monthly AI credit allowance runs out.

**In Czech**: /usage ukáže tokeny po modelech za session a /context to, co plní okno.

**Why it works**: Since usage-based billing, token use is converted into AI credits (1 credit = 0.01 USD, read 2026-12-28). /usage lists session metrics with per-model token totals; /context splits the window into system prompt, instructions, tools, MCP tools and messages.

**Do this**

1. Run /context at the start of a session.
2. Run /usage after each finished task.
3. Check the month under Settings, Billing, AI usage on github.com.

```text
/context
/usage
```

**What it costs you**: The web page generally cannot trace credits to a single prompt or session.

**How to verify it worked**: Compare /usage with the AI usage page on github.com after the session.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
- [Context management in Copilot CLI](https://docs.github.com/en/copilot/concepts/prompting-and-context/context-management), tier A, accessed 2026-12-28
- [Usage-based billing for individuals](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing), tier A, accessed 2026-12-28
