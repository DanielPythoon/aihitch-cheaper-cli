---
id: cross-delegation-depth-one-three
tool: cross-tool
category: delegation
evidence: VERIFIED
applies_from: "Cross-tool 2026-11-29"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: new
title_cs: "Jedna úroveň a nejvýš tři paralelní subagenti"
---
# Jedna úroveň a nejvýš tři paralelní subagenti

**Co to řeší**: Každý subagent má vlastní kontext, takže rozvětvení násobí útratu.

**Stručně**: Všechna tři CLI umí delegaci omezit, jejich výchozí hodnoty se ale hodně liší.

**Proč to funguje**: Claude Code má proměnné pro souběh (výchozí 64) a hloubku (výchozí 3), Vibe max_subagents (výchozí 32). Codex má tabulku [agents]: V2 má už ve výchozím stavu 3 souběžné subagenty, V1 jich má 6 a hloubka je 1, kterou V2 ignoruje.

**Postup**

1. Limit nastav v každém nástroji, který používáš.
2. Deleguj jen nezávislé otázky.

```text
# Claude Code
export CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=3
export CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1
# Codex config.toml
[agents]
max_concurrent_threads_per_session = 3
# Vibe config.toml
max_subagents = 3
max_concurrent_subagents = 3
```

**Co tě to stojí**: Široké úlohy trvají déle.

**Jak ověřit, že to funguje**: Požádej každý nástroj o široké rozvětvení a spočítej běžící agenty.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
- [Codex source: core config resolution (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/config/mod.rs), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), úroveň A, ověřeno 2026-12-27
