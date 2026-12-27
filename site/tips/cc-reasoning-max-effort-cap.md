---
id: cc-reasoning-max-effort-cap
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.267+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Strop effortu nastav přes maxEffortLevel"
---
# Set maxEffortLevel as a ceiling

**What it fixes**: One forgotten xhigh keeps spending on every later task.

**In Czech**: maxEffortLevel zastropuje /effort, --effort, frontmatter i výchozí úroveň modelu. Strop pro model patří do modelSettings.

**Why it works**: The cap is applied by the client, so it can be exceeded by some requests; the lowest cap across scopes wins.

**Do this**

1. Set the ceiling you want for daily work.
2. Exempt a model for design work through modelSettings.
3. Use managed settings for a team.

```text
{
  "maxEffortLevel": "high"
}
```

**What it costs you**: A hard problem may need the level you just blocked.

**How to verify it worked**: Try /effort max and confirm it is limited.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), tier A, accessed 2026-12-27
