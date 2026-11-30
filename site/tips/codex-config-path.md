---
id: codex-config-path
tool: codex-cli
category: configuration
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 2 min
savings: unquantified
risk: low
origin: seed
title_cs: "Upravuj konfiguraci Codexu, ne Claude"
---
# Edit Codex configuration, not Claude configuration

**What it fixes**: Cross-tool articles often put Codex keys into ~/.claude/settings.json, where they do nothing.

**In Czech**: Codex čte ~/.codex/config.toml a důvěryhodné projektové .codex/config.toml soubory.

**Why it works**: Codex has its own TOML hierarchy and precedence rules.

**Do this**

1. Use user config for personal defaults.
2. Use project config for checked-in repository policy.
3. Confirm effective behavior with a one-off -c override.

```text
$EDITOR ~/.codex/config.toml
```

**What it costs you**: User config is global, while project config is honored only under the documented trust rules.

**How to verify it worked**: Run codex with one harmless -c override and confirm the session reports the intended setting.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Editing ~/.claude/settings.json cannot configure Codex CLI.

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-08-21
- [Codex basic configuration](https://learn.chatgpt.com/docs/config-file/config-basic), tier A, accessed 2026-08-21
