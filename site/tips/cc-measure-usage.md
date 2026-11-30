---
id: cc-measure-usage
tool: claude-code
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-11-29
effort: 10 min
savings: unquantified
risk: low
origin: seed
title_cs: "Měř spotřebu podle způsobu placení"
---
# Measure usage by billing reality

**What it fixes**: A dollar estimate in a subscription session is not the amount charged on an invoice.

**In Czech**: Pro limity použij /usage a pro opakovatelné srovnání JSON telemetrii.

**Why it works**: Claude reports token and per-model usage; subscription surfaces may show API-equivalent cost rather than incremental billing.

**Do this**

1. Record model, CLI version, billing mode, and cache fields.
2. Repeat both variants at least three times.
3. Report correctness and median plus range.
4. On Pro, Max, Ultra, Team, or Enterprise plans, read the /usage breakdown by skills, subagents, plugins, and MCP servers; review its recommendations before pressing f to apply them (v2.1.305+).

```text
claude -p 'YOUR FIXED TASK' --output-format json
# interactive plan breakdown:
/usage
```

**What it costs you**: Repeated benchmarks consume real API money or subscription capacity.; Synthetic fixtures may not represent production repositories.

**How to verify it worked**: Validate that the JSON includes usage, modelUsage, total_cost_usd, and the expected answer.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-11-29
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-11-29
