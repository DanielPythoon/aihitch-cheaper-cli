---
id: codex-reasoning-exec-effort-flag
tool: codex-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Místo -c použij nové přepínače exec"
---
# Use the new exec flags instead of -c

**What it fixes**: Scripts that use -c print deprecation warnings since 0.175 and may stop working later.

**In Czech**: Codex 0.180 přidal do codex exec a review přepínač --effort, pro lokální běhy i --verbosity a --reasoning-summary.

**Why it works**: -c/--config is deprecated and limited to legacy keys; dedicated flags and config.toml replace it.

**Do this**

1. Update to 0.180 or newer.
2. Replace -c model_reasoning_effort with --effort.

```text
codex exec --effort low --verbosity low 'check package scripts'
```

**What it costs you**: No material trade-off beyond verification time was identified.

**How to verify it worked**: codex exec --help lists --effort.

**Savings evidence**: unquantified; Taken from the release notes and source; not run here (the local install is 0.174.0, which lacks the flags).

**Quality gate**: not_applicable

**Sources**

- [Codex CLI 0.180.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.180.0), tier A, accessed 2026-12-27
- [Codex CLI 0.175.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.175.0), tier A, accessed 2026-12-27
