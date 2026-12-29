---
id: copilot-budget-session-limit
tool: copilot-cli
category: cost-guardrails
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před dlouhým nebo neinteraktivním během nastav strop kreditů"
---
# Cap AI credits before a long or headless run

**What it fixes**: A looping agent can spend credits with nobody watching.

**In Czech**: --max-ai-credits nastaví měkký limit; neinteraktivní běh po jeho dosažení skončí.

**Why it works**: The limit must be at least 30 AI credits and is soft: a response already running can exceed it. The help of 1.0.129 says it applies across the current conversation and that /clear and /new reset the used credits but keep the limit; one documentation page says per response instead.

**Do this**

1. For scripts pass --max-ai-credits with -p.
2. Interactively use /limits set max-ai-credits.
3. For a monthly hard stop set an AI credits budget on github.com.

```text
copilot -p "run the tests and fix the first failure" --max-ai-credits 30
# interactive:
/limits set max-ai-credits 100
```

**What it costs you**: Work can end unfinished. The feature was in public preview on 2026-12-28.

**How to verify it worked**: Open /limits to see the active value and watch a small run stop at it.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Setting a session limit in Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit), tier A, accessed 2026-12-28
- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
