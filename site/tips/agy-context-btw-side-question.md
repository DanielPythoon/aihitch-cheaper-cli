---
id: agy-context-btw-side-question
tool: agy-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Antigravity CLI 1.6.4"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vedlejší otázky polož přes /btw, zatímco agent pracuje"
---
# Ask side questions with /btw while the agent works

**What it fixes**: A side question typed as a normal message joins the main thread and is carried into every later turn.

**In Czech**: /btw odpoví na vedlejší otázku na pozadí a nepřeruší hlavní konverzaci.

**Why it works**: /btw <query> asks in the background without interrupting the main conversation; /copy btw copies the latest answer. The side question still uses quota.

**Do this**

1. Use /btw for a quick clarification that the task does not need.
2. Copy the answer with /copy btw if you want to keep it.
3. Send real changes of direction as a normal message.

```text
/btw What does the --print-timeout flag do?
```

**What it costs you**: The main agent does not learn from the side answer.

**How to verify it worked**: Run /context before and after: the main conversation should not grow by the side exchange.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-28
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-28
