---
id: codex-context-post-turn-compact
tool: codex-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Kompakci pusť po odpovědi, ne uprostřed práce"
---
# Compact after the answer, not in the middle of work

**What it fixes**: Automatic compaction can hit in the middle of a task and force rereads.

**In Czech**: model_post_turn_compact_threshold_percent spustí kompakci po finální odpovědi, když je okno takto zaplněné.

**Why it works**: The key takes 0 to 100 percent of the usable window; 0 or unset disables turn-end compaction. Existing auto-compact limits still apply.

**Do this**

1. Set it in config.toml.
2. Start around 70 and watch whether the next turn rereads files.

```text
# ~/.codex/config.toml
model_post_turn_compact_threshold_percent = 70
```

**What it costs you**: Compaction costs tokens and drops detail even when you were about to finish.

**How to verify it worked**: Fill a session past the threshold and confirm compaction runs after the answer.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
- [Codex source: context_window.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/session/context_window.rs), tier A, accessed 2026-12-27
