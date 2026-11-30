---
id: cc-workflow-headless-json
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 15 min
savings: unquantified
risk: low
origin: seed
title_cs: "Pro opakovatelné úlohy použij headless JSON"
---
# Use headless JSON for repeatable jobs

**What it fixes**: Interactive sessions hide prompt drift and make run-to-run comparisons difficult.

**In Czech**: Fixní prompt a strukturovaný záznam udělají z optimalizace ceny reprodukovatelný experiment.

**Why it works**: claude -p with JSON output exposes usage, cost estimate, and per-model token fields.

**Do this**

1. Freeze the prompt and fixture.
2. Use a clean process for every run.
3. Store raw JSON before summarizing medians.

```text
claude -p 'YOUR FIXED TASK' --output-format json --json-schema '{"type":"object"}'
```

**What it costs you**: Fresh non-interactive runs lose conversational correction and may begin with a cold cache.

**How to verify it worked**: Validate the JSON and preserve the CLI version beside the run record.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-08-21
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
