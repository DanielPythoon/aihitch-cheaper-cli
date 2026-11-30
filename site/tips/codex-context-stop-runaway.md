---
id: codex-context-stop-runaway
tool: codex-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Zastav opakovanou compact-and-reread smyčku"
---
# Stop repeated compact-and-reread loops

**What it fixes**: A long autonomous run can spend most of its traffic reconstructing context without advancing the task.

**In Czech**: Když Codex opakovaně compactuje a znovu skenuje stejné repo, ulož stav a restartuj session.

**Why it works**: A current GitHub issue documents one 5.9-hour run with 74 compactions and heavy cached rereads; this is a reported failure mode, not a universal rate.

**Do this**

1. Set an observable stop condition for repeated compaction or identical searches.
2. Write completed work and remaining steps to a handoff.
3. Start a clean session and validate repository state.

```text
If you compact twice without completing a new acceptance criterion, stop and write a handoff before continuing.
```

**What it costs you**: Restarting loses warm context and requires a careful handoff.

**How to verify it worked**: Inspect JSONL or session telemetry for repeated commands, compactions, and no new accepted result.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: A reported run reached 74 compactions; persistence was not productive progress.

**Sources**

- [Codex repeated compaction issue report](https://github.com/openai/codex/issues/36664), tier B, accessed 2026-08-21
