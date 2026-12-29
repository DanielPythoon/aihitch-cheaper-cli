---
id: deepseek-setup-codex-review-script
tool: deepseek
category: configuration
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Setup skript DeepSeeku pro Codex si před spuštěním přečti"
---
# Read the DeepSeek Codex setup script before running it

**What it fixes**: Piping a remote script straight into the shell changes ~/.codex without you seeing what it does.

**In Czech**: DeepSeek nabízí skript, který přepíše nastavení Codexu; nejdřív ho stáhni a přečti.

**Why it works**: The documented script needs Codex 0.164 or later, writes ~/.codex/models.json and updates config.toml with a deepseek provider that uses wire_api = "responses". The key is stored in experimental_bearer_token. Option 9 restores the previous setup.

**Do this**

1. Back up ~/.codex/config.toml.
2. Download the script to a file and read it.
3. Run it only if you accept the changes, then set model_reasoning_effort to what the task needs.

```text
cp ~/.codex/config.toml ~/.codex/config.toml.bak
curl -fsSL https://cdn.deepseek.com/api-docs/codex-deepseek-setup-en.sh -o codex-deepseek-setup.sh
less codex-deepseek-setup.sh
```

**What it costs you**: The API key ends up in a config file in plain text; restrict its permissions.

**How to verify it worked**: After running it, compare config.toml with the backup and confirm only the expected keys changed.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Anti-pattern caught**: bash <(curl ...) without reading the script.

**Sources**

- [DeepSeek API docs: Integrate with Codex](https://api-docs.deepseek.com/quick_start/agent_integrations/codex), tier A, accessed 2026-12-28
