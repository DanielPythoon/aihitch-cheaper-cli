---
id: codex-measure-exec-json
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 10 min
savings: unquantified
risk: low
origin: seed
title_cs: "Sbírej per-turn JSON telemetrii"
---
# Capture per-turn JSON telemetry

**What it fixes**: A final prose answer does not reveal whether a cheaper-looking variant reread much more context.

**In Czech**: codex exec --json zapisuje input, cached input, output i reasoning pro opakovatelnou analýzu.

**Why it works**: JSONL events include turn completion usage and can be summarized without scraping the terminal UI.

**Do this**

1. Use a fixed prompt and read-only sandbox.
2. Store all events, not only the last message.
3. Validate answer quality before comparing usage.

```text
codex exec --json --sandbox read-only --skip-git-repo-check 'YOUR FIXED TASK'
```

**What it costs you**: Scripted runs consume plan/API capacity and can miss interactive corrections.

**How to verify it worked**: Find turn.completed and verify input_tokens, cached_input_tokens, output_tokens, and reasoning_output_tokens exist.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), tier A, accessed 2026-08-21
