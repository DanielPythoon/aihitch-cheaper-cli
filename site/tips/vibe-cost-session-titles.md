---
id: vibe-cost-session-titles
tool: mistral-vibe
category: cache-economics
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni generované názvy session, pokud je nepotřebuješ"
---
# Turn off generated session titles if you do not need them

**What it fixes**: Background calls add requests that do no work on the task.

**In Czech**: Interaktivní session udělá až dvě volání kvůli názvu. [session_logging] generate_titles = false je zruší.

**Why it works**: Titles run on utility_models.title; unset, Vibe uses a small fast Mistral model where the deployment serves one and the session model otherwise. Headless runs and subagents get no title.

**Do this**

1. Set [session_logging] generate_titles = false, or point utility_models.title at a small model.
2. Expect the session list to show message previews instead.

```text
[session_logging]
generate_titles = false
```

**What it costs you**: Old sessions are harder to find by name.; The saving is small.

**How to verify it worked**: Start a session and confirm the list shows the message preview.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
