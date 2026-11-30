---
id: cc-tools-hook-filter-tests
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Výstup testů filtruj automaticky hookem PreToolUse"
---
# Filter test output automatically with a PreToolUse hook

**What it fixes**: Manual filtering works only when someone remembers it; one unfiltered test run can add thousands of lines that every later turn re-reads.

**In Czech**: Hook přepíše testovací příkaz, aby do kontextu šel jen konec výstupu. Nespoléhá na to, že si model vzpomene.

**Why it works**: A PreToolUse hook on Bash returns hookSpecificOutput.updatedInput with a rewritten command. updatedInput replaces the whole tool input, so the hook merges the new command into the original input. The official example pipes to tail and loses the test exit code; adding set -o pipefail keeps it.

**Do this**

1. Save the script below as ~/.claude/hooks/filter-test-output.sh and make it executable.
2. Register it under hooks.PreToolUse with matcher Bash.
3. Keep the regex strict so only plain test commands are rewritten.
4. Check /hooks to confirm it is active.

```text
// ~/.claude/settings.json
{"hooks":{"PreToolUse":[{"matcher":"Bash","hooks":[{"type":"command","command":"~/.claude/hooks/filter-test-output.sh"}]}]}}

#!/bin/bash
# ~/.claude/hooks/filter-test-output.sh
input=$(cat)
cmd=$(echo "$input" | jq -r '.tool_input.command')
pattern='^(npm test|pytest|go test)( [^;&|<>`$#\\[:cntrl:]]*)?$'
if [[ "$cmd" =~ $pattern ]]; then
  filtered="set -o pipefail; $cmd 2>&1 | tail -n 100"
  echo "$input" | jq --arg c "$filtered" '{hookSpecificOutput:{hookEventName:"PreToolUse",updatedInput:(.tool_input + {command:$c})}}'
else
  echo '{}'
fi
```

**What it costs you**: The first failure can scroll out of the last 100 lines on very noisy suites; raise the tail or add a grep for errors.; Requires jq on the machine.

**How to verify it worked**: Run a failing test through Claude and confirm the tool result shows only the tail and still reports a non-zero exit code.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: The documented example pipes to tail without pipefail, so a failing suite reports exit code 0.

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-11-29
- [Hooks reference](https://code.claude.com/docs/en/hooks), tier A, accessed 2026-11-29
