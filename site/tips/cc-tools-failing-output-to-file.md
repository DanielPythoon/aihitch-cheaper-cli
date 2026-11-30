---
id: cc-tools-failing-output-to-file
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-30
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Dlouhý log padajícího příkazu ulož do souboru sám"
---
# Send long failing logs to a file yourself

**What it fixes**: A failing build or test suite with a long log hides the real error in the cut middle, so Claude reruns the whole command to see it.

**In Czech**: Padající příkaz dostane jen výřez začátku a konce, zhruba 10 000 znaků, a žádnou cestu k souboru. Střed logu se ztratí.

**Why it works**: Claude Code treats a non-zero exit as a failure (exit 1 is benign only for grep, rg, find, diff, test, git diff, git grep and a few others) and shows at most about 10,000 characters of head and tail with no saved file. Redirecting the log yourself and printing the exit code plus a grep for errors keeps the full log on disk and puts only the useful lines into context.

**Do this**

1. Ask Claude, or put one line in CLAUDE.md, to run long builds and test suites with output redirected to a log file.
2. Print the exit code and the error lines, not the whole log.
3. Let Claude open the log with Read or Grep only if the excerpt is not enough.

```text
npm test > .claude-test.log 2>&1; echo "exit=$?"; grep -nE 'FAIL|Error|error:' .claude-test.log | head -40
# CLAUDE.md: Run long test suites with output redirected to a log file; show exit code and error lines.
```

**What it costs you**: A grep pattern that misses the project's error format hides the failure; adjust it per stack.; Add the log file to .gitignore.

**How to verify it worked**: Break one test in a large suite; Claude should name the failing test from the grep lines without rerunning the suite.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference), tier A, accessed 2026-11-30
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-11-30
