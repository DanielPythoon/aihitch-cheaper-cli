---
id: opencode-measure-stats
tool: opencode
category: measurement
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Rozpad útraty přes opencode stats"
---
# Break down spend with opencode stats

**What it fixes**: With several providers you do not know which model eats the budget.

**In Czech**: opencode stats ukáže zaznamenanou spotřebu po dnech, modelech a projektech.

**Why it works**: The command aggregates local session data; --cost adds cost and token details.

**Do this**

1. Run it weekly.
2. Compare models, then projects.
3. Check the provider invoice too.

```text
opencode stats --days 7
opencode stats --models
opencode stats --cost
```

**What it costs you**: It is what OpenCode recorded, not your invoice.

**How to verify it worked**: The numbers change after a session.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode CLI commands](https://opencode.ai/docs/cli/commands), tier A, accessed 2026-12-28
