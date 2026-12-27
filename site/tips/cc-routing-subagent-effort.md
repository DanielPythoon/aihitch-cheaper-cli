---
id: cc-routing-subagent-effort
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.238 (variable needs 2.1.316+)"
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

**Why it works**: The effort frontmatter field bounds reasoning for that agent without changing every session turn. CLAUDE_CODE_SUBAGENT_EFFORT (2.1.316+) sets a level for subagents when nothing else names one; the frontmatter field, a per-call effort and CLAUDE_CODE_EFFORT_LEVEL win over it, and it does not apply to forks or teammates. On a model other than the main one, the session effort level does not apply.

**Do this**

1. Add effort: low to deterministic lookup agents.
2. Keep medium or higher for diagnosis and architecture.
3. For agents without an effort field, set CLAUDE_CODE_SUBAGENT_EFFORT as the default (2.1.316+).
4. Evaluate correctness on representative repository tasks.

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
- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
- [Claude Code CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
