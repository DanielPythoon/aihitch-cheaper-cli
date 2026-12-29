---
id: grok-users-weekly-pool
tool: grok-cli
category: measurement
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Rozvrhni si týden: někomu Grok vyčerpá fond za 20 až 30 promptů"
---
# Plan the Grok week: some users empty the pool in 20 to 30 prompts

**What it fixes**: Running out early in the week stops work that cannot wait.

**In Czech**: Od uživatelů: zkušenosti s týdenním limitem se hodně liší.

**Why it works**: One Hacker News user says about 20 to 30 simple coding or review prompts end the week; others report long runs without reaching the quota. Your plan, model and context size matter.

**Do this**

1. Read /usage at the start of the week and after the first real task.
2. Keep long loops and subagents for days with headroom.
3. Have a second tool ready for urgent work.

```text
/usage
```

**What it costs you**: Rationing slows down exploratory work.

**How to verify it worked**: After a few tasks you can estimate how many fit into the week.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [Hacker News: SuperGrok allowance in Grok Build](https://news.ycombinator.com/item?id=49796557), tier B, accessed 2026-12-28
- [Hacker News: context window and quota](https://news.ycombinator.com/item?id=49790588), tier B, accessed 2026-12-28
