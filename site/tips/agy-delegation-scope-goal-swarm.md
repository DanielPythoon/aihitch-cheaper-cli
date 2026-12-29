---
id: agy-delegation-scope-goal-swarm
tool: agy-cli
category: delegation
evidence: REPORTED
applies_from: "Antigravity CLI 1.6.4"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Ohranič /goal, /swarm a /boost dřív, než je spustíš"
---
# Bound /goal, /swarm and /boost before you start them

**What it fixes**: A vague /goal or /swarm keeps working across many turns and several agents and can drain the weekly quota.

**In Czech**: Autonomní a multiagentní příkazy mají velký dosah a /goal nemá strop iterací.

**Why it works**: The plans page says /goal runs with no iteration cap and recommends /plan first, named files and verification commands, lighter models for simple worker roles, and /usage before large runs. A swarm member that hits a limit pauses instead of resuming by itself.

**Do this**

1. Run /usage and read the reset timers.
2. Run /plan first on large changes.
3. Give /goal exact files, a verification command and a finish line; keep single-agent work for small edits.

```text
/usage
/goal Make the tests in tests/auth pass. Change only src/auth. Stop when the test command exits 0.
```

**What it costs you**: Writing the scope costs a few minutes and may stop the agent before adjacent fixes.

**How to verify it worked**: The run stops at your finish line; compare /usage before and after.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Anti-pattern caught**: Starting /goal with a one-line wish and no stop condition.

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-28
- [Antigravity docs: Plans](https://antigravity.google/docs/plans), tier A, accessed 2026-12-28
