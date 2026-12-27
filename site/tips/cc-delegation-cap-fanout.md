---
id: cc-delegation-cap-fanout
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.358 (variable needs 2.1.217+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Omez agent fan-out"
---
# Cap agent fan-out

**What it fixes**: Launching an agent per idea feels fast while silently multiplying spend.

**In Czech**: Paralelní agenti kupují rychlost za duplicitní context a tool práci; batch drž malý a ohraničený.

**Why it works**: Each agent has an independent context; official guidance estimates agent teams at roughly seven times a standard session when teammates run in plan mode. CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS caps how many subagents run at once: the default is 64, or 32 with 4 GB of memory or less (before 2.1.349 it could be as low as 20).

**Do this**

1. Set CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=3 for everyday work.
2. Use one worker per independent evidence domain.
3. Stop workers once coverage is sufficient.
4. Prefer sequential delegation where cache or shared findings matter.

```text
export CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=3
# and in the prompt:
Delegate at most three independent read-only questions; do not duplicate repository scans.
```

**What it costs you**: A smaller batch can increase wall-clock latency.

**How to verify it worked**: Record aggregate tokens across parent and every worker, plus wall-clock time and answer quality.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Unbounded agent teams optimize elapsed time while obscuring total spend.

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-12-27
- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
