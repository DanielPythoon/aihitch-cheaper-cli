---
id: agy-tools-preinvocation-turn-cap
tool: agy-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Zastav nekonečné tahy hookem PreInvocation"
---
# Stop runaway turns with a PreInvocation hook

**What it fixes**: agy documents no user-set turn cap for interactive or headless runs, and a looping agent keeps calling the model.

**In Czech**: Hook PreInvocation běží před každým voláním modelu a může vrátit terminationBehavior terminate. Strop nebo blokace pak nestojí žádné tokeny modelu.

**Why it works**: PreInvocation receives invocationNum (0-indexed model invocation) and can output terminationBehavior "terminate", paired with an errorMessage step to show why. In -p mode the turn is marked errored with a non-zero exit code. Hooks live in .agents/hooks.json (workspace) or ~/.gemini/config/hooks.json (global). Injected messages stay in history, so inject only when content changes. A hook that fails (non-zero exit, timeout, invalid JSON) is ignored and the agent continues.

**Do this**

1. Save the script below and make it executable.
2. Register it under PreInvocation in .agents/hooks.json.
3. Pick the limit from measured invocations for your tasks.
4. Check /hooks to confirm it is loaded.

```text
# file 1: .agents/hooks.json (do not copy this line)
{ "invocation-cap": { "PreInvocation": [ { "type": "command", "command": "./.agents/hooks/invocation-cap.sh" } ] } }

#!/bin/sh
# .agents/hooks/invocation-cap.sh
n=$(jq -r '.invocationNum')
if [ "$n" -ge 40 ]; then
  echo '{"injectSteps":[{"errorMessage":{"userMessage":"Invocation cap reached"}}],"terminationBehavior":"terminate"}'
else
  echo '{}'
fi
```

**What it costs you**: Whether invocationNum counts per turn or per conversation is not stated; check it with the test above before relying on a number.; A broken hook fails open: without jq, on a wrong path or a timeout the cap silently does not apply.; Requires jq.

**How to verify it worked**: Set the cap to 2, run a multi-step task, and confirm the run stops with the message and, in -p mode, a non-zero exit code.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: Hooks](https://antigravity.google/docs/hooks), tier A, accessed 2026-12-27
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
