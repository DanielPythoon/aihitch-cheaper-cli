---
id: vibe-workflow-headless-approvals
tool: mistral-vibe
category: workflow
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Před headless během povol potřebné příkazy"
---
# Allow the needed commands before a headless run

**What it fixes**: The agent retries variants of a denied command until the turn limit.

**In Czech**: Bez --auto-approve se volání, které by se ptalo, zamítne a tah je zbytečný. Potřebné příkazy dej na allowlist.

**Why it works**: The default policy auto-approves edits and asks for other tools; in headless mode asking means denial.

**Do this**

1. Add test and build commands to the shell allowlist in config.toml; an allowlist in a custom agent file is ignored.
2. Prefer this over --auto-approve.
3. Read denied calls in the session journal.

```text
# ~/.vibe/config.toml
[tools.bash]
allowlist_extra = ["npm test", "npm run build", "rg"]
```

**What it costs you**: A broad allowlist runs commands without review.

**How to verify it worked**: Run the job once and confirm no call was denied.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), tier A, accessed 2026-12-27
- [Mistral Vibe source: built-in agents (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/agents/models.py), tier A, accessed 2026-12-27
