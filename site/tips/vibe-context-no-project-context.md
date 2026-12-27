---
id: vibe-context-no-project-context
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "U jednorázových dotazů vynech kontext projektu"
---
# Skip project context for one-off questions

**What it fixes**: A general question carries repository details it does not use.

**In Czech**: include_project_context = false vynechá ze systémového promptu informace o gitu a pracovní složce.

**Why it works**: The key controls whether project context is composed into the system prompt.

**Do this**

1. Use it through an environment variable for one-off runs.
2. Keep it on for coding work.

```text
VIBE_INCLUDE_PROJECT_CONTEXT=false vibe -p 'explain this error message: ...'
```

**What it costs you**: The model no longer knows which repository it is in.

**How to verify it worked**: Compare input tokens in export.json of two identical runs.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
