---
id: cc-routing-subagent-effort
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž effort u jednoduchého subagenta"
---
# Lower effort per simple subagent

**What it fixes**: A cheap model can still spend unnecessary reasoning tokens on mechanical lookup.

**In Czech**: Aktuální frontmatter agenta umí vlastní effort nezávislý na hlavní session.

**Why it works**: The effort frontmatter field bounds reasoning for that agent without changing every session turn.

**Do this**

1. Add effort: low to deterministic lookup agents.
2. Keep medium or higher for diagnosis and architecture.
3. Evaluate correctness on representative repository tasks.

```text
---
name: locator
description: Finds symbols and files only
tools: Read, Grep, Glob
model: haiku
effort: low
---
```

**What it costs you**: Low effort may stop search early.

**How to verify it worked**: Compare output tokens (and output_tokens_details.thinking_tokens where the API reports it) and correctness across at least three fixed runs.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-12-27
