---
id: agy-measure-headless-finished-reason
tool: agy-cli
category: measurement
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20 (needs 1.4.11+)"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Useknutou headless odpověď poznáš podle finished_reason"
---
# Detect cut-off headless answers with finished_reason

**What it fixes**: Scripts treat a partial answer as complete, then pay again to fix the damage downstream.

**In Czech**: S --output-format json má finished_reason hodnotu print_timeout, když odpověď useknul --print-timeout.

**Why it works**: Since 1.4.11 json and stream-json results include finished_reason when a turn ended early: print_timeout, interrupted, or error. The field is omitted on a normal finish. Since 1.5.0 a print timeout also exits with code 3.

**Do this**

1. Add --output-format json to scripted runs.
2. Fail or retry the job when finished_reason is present.
3. Keep --print-timeout to cap runaway jobs.

```text
agy -p "Summarize the diff" --output-format json --print-timeout 5m > out.json
jq -e 'has("finished_reason") | not' out.json || echo "partial answer"
```

**What it costs you**: A timeout that is too short wastes the partial run; set it from measured durations.

**How to verify it worked**: Run a long prompt with a very short timeout and confirm finished_reason is print_timeout.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
- [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless), tier A, accessed 2026-12-27
