---
id: vibe-config-strict
tool: mistral-vibe
category: configuration
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Přísný režim ověří, že úsporná nastavení opravdu platí"
---
# Use strict config so savings settings really apply

**What it fixes**: A setting that looks right, such as [tools.grep], does nothing and the warning is easy to miss.

**In Czech**: strict_config = true nebo VIBE_STRICT_CONFIG=1 odmítne překlepy, zrušené a neúčinné klíče, ne jen varuje.

**Why it works**: Vibe checks user config, trusted project config and the active agent profile. There is no grep tool, so [tools.grep] has no effect; search follows [tools.bash].

**Do this**

1. Set VIBE_STRICT_CONFIG=1 in CI.
2. Fix every reported key.
3. vibe config schema prints all valid settings.

```text
# interactive start: an invalid config is refused before any prompt
VIBE_STRICT_CONFIG=1 vibe
vibe config schema > vibe.schema.json
```

**What it costs you**: One old key stops the whole job.

**How to verify it worked**: Add a misspelt key such as max_subagnets and confirm the session start is refused with a suggestion.

**Savings evidence**: unquantified; Refusal reproduced locally on 3.2.9 without any model call.

**Quality gate**: not_applicable

**Anti-pattern caught**: Copying [tools.grep] exclude patterns and assuming the search is now narrower.

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
