---
id: agy-budget-ai-credits-off
tool: agy-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Antigravity CLI 1.6.4"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nech useG1Credits vypnuté, pokud nechceš utrácet AI kredity"
---
# Keep useG1Credits off unless you mean to spend AI credits

**What it fixes**: After the plan quota runs out, a long agent run can continue on AI credits without you noticing the spend.

**In Czech**: useG1Credits určuje, jestli po vyčerpání kvóty tarifu běží požadavky dál za placené AI kredity.

**Why it works**: useG1Credits in settings.json is false by default. When it is true, model requests use AI credits after the plan quota runs out. A quota limit prompt can also turn overages on. It is not available for business accounts.

**Do this**

1. Open ~/.gemini/antigravity-cli/settings.json and check useG1Credits.
2. Keep it false for unattended or exploratory work.
3. Run /credits to see the remaining balance before you turn it on.

```text
{
  "useG1Credits": false
}
```

**What it costs you**: Work stops at the quota limit until the refresh, unless you switch credits on.

**How to verify it worked**: With the setting off and the quota exhausted, agy shows a limit prompt instead of continuing on credits. Compare /credits before and after a session.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-28
- [Antigravity docs: Plans](https://antigravity.google/docs/plans), tier A, accessed 2026-12-28
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-28
