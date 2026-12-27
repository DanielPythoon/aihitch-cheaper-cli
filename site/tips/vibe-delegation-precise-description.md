---
id: vibe-delegation-precise-description
tool: mistral-vibe
category: delegation
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Popisy subagentů piš krátce a přesně"
---
# Write short, precise subagent descriptions

**What it fixes**: A vague or truncated description makes the model delegate the wrong work or not delegate at all.

**In Czech**: Systémový prompt vypíše nejvýš 30 subagentů a každý popis ořízne na 200 znaků.

**Why it works**: The model sees name and description of explore and of each custom subagent at session start; the rest is only reachable through agents.list_configs.

**Do this**

1. State when to use the agent in the first sentence.
2. Say what it returns.
3. Keep the description under 200 characters and remove agents you do not use.

```text
description = "Use to locate files or symbols. Searches with rg and returns path:line only, no file dumps."
```

**What it costs you**: Changes show up only in a new session.

**How to verify it worked**: Start a new session, give a matching task and check that the right subagent is spawned.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
