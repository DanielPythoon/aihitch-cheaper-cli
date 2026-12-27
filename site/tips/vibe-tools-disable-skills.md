---
id: vibe-tools-disable-skills
tool: mistral-vibe
category: tool-layer
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni skilly, které úloha nepotřebuje"
---
# Turn off skills the task does not need

**What it fixes**: Every installed skill adds its name and description to the prompt.

**In Czech**: enabled_skills a disabled_skills fungují globálně i pro agenta a berou i vzory.

**Why it works**: Only enabled skills are offered to the model.

**Do this**

1. List what you really use.
2. Disable the rest globally or in the agent file.

```text
disabled_skills = ["experimental-*"]
# or allow only a few:
# enabled_skills = ["vibe", "review-*"]
```

**What it costs you**: A disabled skill cannot help even when it would.

**How to verify it worked**: Compare /context before and after in a new session.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
