---
id: grok-delegation-limit-subagents
tool: grok-cli
category: delegation
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "U malých úkolů v Groku vypni subagenty"
---
# Turn subagents off for small Grok tasks

**What it fixes**: For a one-file fix, delegation adds separate sessions whose tokens you also pay for.

**In Czech**: Subagenti jsou ve výchozím stavu zapnutí a každý má vlastní kontext.

**Why it works**: Subagents are independent child sessions that return a summary. --no-subagents disables them for a session, [subagents] enabled = false permanently, and [subagents.models] routes a type to another model.

**Do this**

1. Use --no-subagents for small, well-scoped edits.
2. Keep them for wide exploration that would flood the main window.
3. Route a read-only type such as explore to a cheaper model if your account has one.

```text
grok --no-subagents

# ~/.grok/config.toml
[subagents]
enabled = false
```

**What it costs you**: Large searches then fill the main context.

**How to verify it worked**: /tasks shows no subagents during the run; compare /usage on the same task.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: Subagents](https://docs.grok.com/build/features/subagents), tier A, accessed 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
- [Grok Build docs: CLI reference](https://docs.grok.com/build/cli/reference), tier A, accessed 2026-12-28
