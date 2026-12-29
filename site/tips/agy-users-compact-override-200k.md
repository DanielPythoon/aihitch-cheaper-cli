---
id: agy-users-compact-override-200k
tool: agy-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Posuň bod kompaktování přes AGY_CLI_AUTO_COMPACT_OVERRIDE"
---
# Set the compaction point with AGY_CLI_AUTO_COMPACT_OVERRIDE

**What it fixes**: Automatic compaction around 140k to 150k tokens was reported to make the agent forget constraints mid-task.

**In Czech**: Od uživatelů: kdo naráží na brzké kompaktování, nastavuje práh absolutním číslem.

**Why it works**: A commenter on issue 878 sets AGY_CLI_AUTO_COMPACT_OVERRIDE=200K. Reports differ: another comment says it fails for ACP, and a Google forum reply said the threshold was not configurable at that time.

**Do this**

1. Set the variable in the shell before starting agy.
2. Restart agy and check the threshold in /context.
3. Raise it to keep more history, lower it to send less on each turn.

```text
export AGY_CLI_AUTO_COMPACT_OVERRIDE=200K
```

**What it costs you**: A higher threshold sends more tokens on every turn.

**How to verify it worked**: The threshold shown by /context changes. If it does not, your version ignores the variable.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [antigravity-cli issue 878: auto-compaction threshold](https://github.com/google-antigravity/antigravity-cli/issues/878), tier B, accessed 2026-12-28
