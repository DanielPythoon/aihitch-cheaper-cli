---
id: codex-tools-web-search-disabled
tool: codex-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni webové hledání tam, kde nic nepřidá"
---
# Turn web search off where it adds nothing

**What it fixes**: Search results are input tokens; on refactors and local fixes they rarely change the answer.

**In Czech**: web_search = "disabled" v config.toml má přednost před feature flagy. Přes profily ho necháš zapnuté jen tam, kde je potřeba.

**Why it works**: Codex resolves the web search mode from the explicit web_search key first (disabled, cached, indexed, or live), then from the deprecated web_search_cached and web_search_request features. --search enables live search for a run.

**Do this**

1. Set web_search = "disabled" in a profile file such as ~/.codex/local.config.toml.
2. Keep a research profile with cached or live search.
3. Use --search for a one-off run that needs fresh docs.

```text
# ~/.codex/local.config.toml
web_search = "disabled"

codex --profile local
```

**What it costs you**: Without search Codex cannot check current documentation and may rely on outdated knowledge.

**How to verify it worked**: Ask a question that would normally trigger a search under the local profile and confirm no web search tool call appears.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: A [profiles.local] table in config.toml no longer works: current Codex refuses it and asks for local.config.toml.

**Sources**

- [Codex source: core config resolution (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/config/mod.rs), tier A, accessed 2026-12-27
- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
- [Codex source: profile loading (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/config/src/loader/mod.rs), tier A, accessed 2026-12-27
- [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli), tier A, accessed 2026-12-27
