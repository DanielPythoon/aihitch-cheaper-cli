---
id: codex-reasoning-rollout-budget
tool: codex-cli
category: reasoning-budget
evidence: REPORTED
applies_from: "Codex CLI 0.166.0 (under development)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Sleduj experimentální rollout budget"
---
# Watch the experimental rollout budget

**What it fixes**: There is no simple per-run token cap for interactive Codex sessions today.

**In Czech**: features.rollout_budget umí omezit vážené tokeny na běh s připomínkami, ve verzi 0.166.0 je ale ve vývoji a vypnutý.

**Why it works**: The source defines limit_tokens, reminder_at_remaining_tokens, enforce_limit (default true), and token weights; usage is output tokens plus non-cached input, weighted. codex features list shows rollout_budget as under development and false.

**Do this**

1. Do not rely on it in production yet.
2. Check codex features list after each upgrade.
3. When it becomes stable, set the limit from measured usage.

```text
codex features list | grep rollout_budget
# when available:
# [features.rollout_budget]
# enabled = true
# limit_tokens = 300000
# reminder_at_remaining_tokens = [50000]
```

**What it costs you**: Experimental: keys and behaviour can change or disappear without notice.

**How to verify it worked**: After an upgrade, confirm the feature is stable before enabling it, then check that reminders fire before the stop.

**Savings evidence**: unquantified; Mechanism present in source; the feature is off and its stop behaviour was not run.

**Quality gate**: not_applicable

**Sources**

- [Codex source: rollout_budget.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/rollout_budget.rs), tier A, accessed 2026-12-27
- [Codex source: core config resolution (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/config/mod.rs), tier A, accessed 2026-12-27
