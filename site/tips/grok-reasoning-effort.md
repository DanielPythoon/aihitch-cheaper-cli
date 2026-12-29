---
id: grok-reasoning-effort
tool: grok-cli
category: reasoning-budget
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav v Groku reasoning effort podle úkolu"
---
# Set reasoning effort per task in Grok

**What it fixes**: Mechanical edits do not need the deepest reasoning, yet they pay for it if the default is high.

**In Czech**: Na konkrétní úkol použij --effort nebo /effort a v config.toml měj umírněný default.

**Why it works**: --effort sets the effort at launch, /effort changes it for the current model, and default_reasoning_effort under [models] sets the default where the model supports it.

**Do this**

1. Run grok models to see what your account offers.
2. Start mechanical work with a low effort.
3. Raise effort only for debugging and design.

```text
grok --effort low

# ~/.grok/config.toml
[models]
default_reasoning_effort = "low"
```

**What it costs you**: Too little effort on a hard bug causes retries that cost more.

**How to verify it worked**: Compare /usage and the result on the same small task at low and high effort.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: CLI reference](https://docs.grok.com/build/cli/reference), tier A, accessed 2026-12-28
- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), tier A, accessed 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
