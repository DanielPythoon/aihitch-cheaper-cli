---
id: codex-profiles-v2
tool: codex-cli
category: workflow
evidence: VERIFIED
applies_from: ">=0.134.0; verified on 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed-corrected
title_cs: "Použij oddělené profilové soubory v2"
---
# Use separate v2 profile files

**What it fixes**: Old examples using [profiles.fast] silently describe a removed configuration model.

**In Czech**: Aktuální profily Codexu jsou v $CODEX_HOME/<name>.config.toml a vybírají se přes --profile.

**Why it works**: Since Codex 0.134.0, profiles are separate files rather than tables inside config.toml.

**Do this**

1. Create fast.config.toml, default.config.toml, and deep.config.toml in ~/.codex.
2. Put only the intended overrides in each.
3. Launch with --profile fast/default/deep.

```text
# ~/.codex/fast.config.toml
model_reasoning_effort = "low"
plan_mode_reasoning_effort = "low"

# launch
codex --profile fast
```

**What it costs you**: A trusted project .codex/config.toml overrides profile values, and it may not set provider or credential keys.

**How to verify it worked**: Run codex --profile fast and confirm it does not report an unknown legacy table.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: The legacy [profiles.name] table and top-level profile key no longer work on current Codex.

**Contradictions resolved**

- The seed assumed profiles were tables in config.toml; current primary documentation explicitly replaces that syntax.

**Sources**

- [Codex advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), tier A, accessed 2026-12-27
