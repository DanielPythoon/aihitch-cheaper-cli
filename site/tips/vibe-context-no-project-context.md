---
id: vibe-context-no-project-context
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: medium
origin: new
title_cs: "U jednorázových dotazů vynech kontext projektu"
---
# Skip project context for one-off questions

**What it fixes**: A general question carries repository details it does not use.

**In Czech**: include_project_context = false vynechá ze systémového promptu kontext projektu i tvoje soubory AGENTS.md.

**Why it works**: The key controls whether project context and both the user and project AGENTS.md files are composed into the system prompt.

**Do this**

1. Use it through an environment variable only for one-off questions that need none of your rules.
2. Keep it on for coding work.

```text
VIBE_INCLUDE_PROJECT_CONTEXT=false vibe -p 'explain this error message: ...'
```

**What it costs you**: The model no longer knows which repository it is in.; Your AGENTS.md rules, including safety rules, do not apply to that run.

**How to verify it worked**: Compare input tokens in export.json of two identical runs.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), tier A, accessed 2026-12-27
