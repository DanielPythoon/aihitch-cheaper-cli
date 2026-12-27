---
id: codex-tools-output-token-limit
tool: codex-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav tool_output_token_limit a omez každý výstup nástroje"
---
# Set tool_output_token_limit to bound every tool result

**What it fixes**: Large shell, grep, or test outputs enter the context manager at up to the model's default budget and are re-sent on every later turn.

**In Czech**: Klíč v config.toml přepíše výchozí ořezávání výstupů nástrojů daného modelu. Dodávaný katalog používá 10 000 tokenů.

**Why it works**: tool_output_token_limit is the token budget applied when tool and function outputs are stored in the context manager. When set, it replaces the model's truncation_policy. codex debug models --bundled shows the shipped default (tokens, limit 10000 for current models).

**Do this**

1. Check the current default with codex debug models --bundled.
2. Redirect long command output to a log file and read only the failing lines.
3. Set a lower value globally or in a profile, for example 4000.
4. Keep a higher profile for log-heavy debugging.

```text
# ~/.codex/config.toml
tool_output_token_limit = 4000
# one run only:
codex -c tool_output_token_limit=4000  # deprecated form
```

**What it costs you**: Truncated outputs can hide the line the model needed; it may rerun a narrower command.

**How to verify it worked**: Run a task with a large command output at both values and compare input tokens in codex exec --json usage events and whether the task still succeeds.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
- [Codex shipped model catalog (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/models-manager/models.json), tier A, accessed 2026-12-27
