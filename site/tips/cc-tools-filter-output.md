---
id: cc-tools-filter-output
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Obří logy filtruj před vstupem do contextu"
---
# Filter giant logs before they enter context

**What it fixes**: Unbounded test and build output becomes repeated input on later turns.

**In Czech**: Modelu dej chyby a okolní důkazy, ne megabajty úspěšného výstupu.

**Why it works**: Local hooks or shell filters can reduce output before it is appended to model context.

**Do this**

1. Preserve exit status, errors, warnings, and a small tail.
2. Write full logs to a file outside the prompt.
3. Tell Claude where the full log is available if needed.

```text
your-test-command > full-output.log 2>&1
rc=$?
grep -niE 'error|warning|fail|panic' full-output.log | head -n 50
tail -n 20 full-output.log
echo "exit=$rc"
(exit $rc)
```

**What it costs you**: Over-filtering can remove the causal line.; Pipelines must preserve the original command's exit status.

**How to verify it worked**: Confirm the filtered command preserves the failure and the full log remains recoverable.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Blindly truncating output without preserving errors can reduce tokens and correctness together.

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
