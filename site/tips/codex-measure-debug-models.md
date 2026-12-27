---
id: codex-measure-debug-models
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Výchozí hodnoty modelů čti přes codex debug models --bundled"
---
# Read shipped model defaults with codex debug models --bundled

**What it fixes**: People tune settings that are already the default, or miss a default that quietly costs more.

**In Czech**: codex debug models --bundled vypíše katalog modelů z tvého buildu jako JSON bez obnovení po síti: kontextové okno, ořezávání, verbosity a reasoning summary.

**Why it works**: With --bundled the catalog is the ModelInfo the local build ships; without it the command may refresh the catalog online. It shows, for example, that current models truncate tool output at 10,000 tokens and default to low verbosity, so setting those values again changes nothing.

**Do this**

1. Run it after every upgrade.
2. Compare the defaults with your config.toml and delete overrides that only repeat them.
3. Keep the JSON next to your measurements.

```text
codex debug models --bundled > codex-models.json
jq '.models[] | {slug, context_window, truncation_policy, default_verbosity}' codex-models.json
```

**What it costs you**: The local catalog can differ from what the server applies; confirm with a real run.

**How to verify it worked**: The command exits 0; compare it with plain codex debug models to see whether the online catalog differs.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli), tier A, accessed 2026-12-27
- [Codex source: debug models (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/main.rs), tier A, accessed 2026-12-27
- [Codex source: model_info.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/models-manager/src/model_info.rs), tier A, accessed 2026-12-27
