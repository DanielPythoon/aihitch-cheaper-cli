---
id: grok-measure-usage-context
tool: grok-cli
category: measurement
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před dlouhým během v Groku zkontroluj /usage a /context"
---
# Check /usage and /context before a long Grok run

**What it fixes**: Usage is shared across a weekly pool, so an unwatched session can consume capacity meant for other work.

**In Czech**: /usage ukáže čerpání kreditu a /context zaplnění okna.

**Why it works**: /usage views credit usage or billing, /context views context usage and /session-info shows session details. The models and pricing page describes one weekly pool shared across Grok products.

**Do this**

1. Run /usage before and after a representative task.
2. Run /context after large file reads.
3. Start a new session or compact when the window is mostly old output.

```text
/usage
/context
/session-info
```

**What it costs you**: Checking takes a moment; the figures are not a per-task invoice.

**How to verify it worked**: The usage figure moves after the task and /context drops after /compact or /new.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), tier A, accessed 2026-12-28
