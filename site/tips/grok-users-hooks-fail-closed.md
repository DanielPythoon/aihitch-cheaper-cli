---
id: grok-users-hooks-fail-closed
tool: grok-cli
category: tool-layer
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: community
title_cs: "U hooků v Groku, které mají blokovat, nastav failClosed"
---
# Set failClosed on Grok hooks that must block

**What it fixes**: A safety hook can silently stop protecting you when its script breaks.

**In Czech**: Od uživatelů: hook, který spadne nebo vyprší, ve výchozím stavu volání pustí.

**Why it works**: Exit code 2 denies and exit code 0 allows. Timeouts, crashes and malformed output are fail-open unless failClosed is true, which applies to PreToolUse and UserPromptSubmit.

**Do this**

1. Exit with code 2 to deny.
2. Set "failClosed": true on blocking hooks.
3. Break the script on purpose once and check that the call is denied.

```text
"hooks": [{ "type": "command", "command": "bin/safety-check.sh", "timeout": 10, "failClosed": true }]
```

**What it costs you**: A broken hook now blocks your work until you fix it.

**How to verify it worked**: Add exit 1 to a copy of the script: the tool call should be denied.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [Flavio Copes: Grok Build guide](https://flaviocopes.com/grok-build/), tier B, accessed 2026-12-28
- [Grok Build docs: Getting started](https://docs.grok.com/build/overview), tier A, accessed 2026-12-28
