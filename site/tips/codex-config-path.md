---
id: codex-config-path
tool: codex-cli
category: configuration
evidence: VERIFIED
applies_from: "Codex CLI 0.175.0+ for the -c deprecation"
verified: 2026-12-27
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
3. Do not rely on -c: since 0.175 it is deprecated and limited to older keys.
4. Use codex debug prompt-input to check the effect; --strict-config works with codex, exec and review, not with debug.

```text
$EDITOR ~/.codex/config.toml
```

**What it costs you**: User config is global, while project config is honored only under the documented trust rules.

**How to verify it worked**: Run codex debug prompt-input before and after a change to project_doc_max_bytes.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Editing ~/.claude/settings.json cannot configure Codex CLI.

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-12-27
- [Codex basic configuration](https://learn.chatgpt.com/docs/config-file/config-basic), tier A, accessed 2026-12-27
- [Codex CLI 0.175.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.175.0), tier A, accessed 2026-12-27
