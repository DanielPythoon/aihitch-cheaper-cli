---
id: grok-users-commit-before-rewind
tool: grok-cli
category: workflow
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: community
title_cs: "Před úpravami od Groku commitni, teprve pak vracej"
---
# Commit before letting Grok edit, then rewind safely

**What it fixes**: Restoring a checkpoint can also remove your own manual edits, and it does not undo pushes or external actions.

**In Czech**: Od uživatelů: jeden návod varuje, že /rewind zahodí necommitnuté úpravy.

**Why it works**: A developer guide reports that /rewind permanently drops uncommitted edits and that checkpoints only revert local files. When a session drifts, it recommends stopping, checking git diff and sending a shorter prompt instead of arguing.

**Do this**

1. Commit or make a WIP commit before a task.
2. When the agent drifts, stop and read git diff.
3. Rewind or reset, then ask again with a shorter, more precise prompt.

```text
git add -A && git commit -m "wip: before agent"
git diff --stat
```

**What it costs you**: Extra WIP commits need tidying up.

**How to verify it worked**: git log shows your checkpoint, so you can return to it whatever the agent does.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [Flavio Copes: Grok Build guide](https://flaviocopes.com/grok-build/), tier B, accessed 2026-12-28
- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), tier A, accessed 2026-12-28
