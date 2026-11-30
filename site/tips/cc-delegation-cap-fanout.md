---
id: cc-delegation-cap-fanout
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Omez agent fan-out"
---
# Cap agent fan-out

**What it fixes**: Launching an agent per idea feels fast while silently multiplying spend.

**In Czech**: Paralelní agenti kupují rychlost za duplicitní context a tool práci; batch drž malý a ohraničený.

**Why it works**: Each agent has an independent context; official guidance estimates agent teams at roughly seven times a standard session in plan mode.

**Do this**

1. Use one worker per independent evidence domain.
2. Stop workers once coverage is sufficient.
3. Prefer sequential delegation where cache or shared findings matter.

```text
Delegate at most three independent read-only questions; do not duplicate repository scans.
```

**What it costs you**: A smaller batch can increase wall-clock latency.

**How to verify it worked**: Record aggregate tokens across parent and every worker, plus wall-clock time and answer quality.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Unbounded agent teams optimize elapsed time while obscuring total spend.

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-08-21
