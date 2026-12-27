---
id: codex-compaction-key
tool: codex-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed-corrected
title_cs: "Použij skutečný klíč pro compaction a nevymýšlej magický limit"
---
# Použij skutečný klíč pro compaction a nevymýšlej magický limit

**Co to řeší**: Úryvky zkopírované z blogů se mohou ignorovat jako neznámé klíče, nebo spustit kompakci ve špatně zvolené chvíli.

**Stručně**: Dokumentovaný klíč je model_auto_compact_token_limit, ne auto_compact_limit.

**Proč to funguje**: Codex nabízí limit a jeho rozsah total/body_after_prefix a model_post_turn_compact_threshold_percent pro kompakci po závěrečné odpovědi (viz codex-context-post-turn-compact).

**Postup**

1. Ponech výchozí hodnotu, dokud telemetrie neukáže problém.
2. Když ladíš, zaznamenej okno modelu a četnost kompakcí.
3. Měň jednu proměnnou a ověřuj správnost v dlouhých sessions.

```text
# Schematic only; keep commented until you have a measured integer.
# model_auto_compact_token_limit = YOUR_MEASURED_INTEGER
# model_auto_compact_token_limit_scope = "total"
```

**Co tě to stojí**: Příliš nízká hodnota kompaktuje opakovaně; příliš vysoká riskuje náhlý limit okna.

**Jak ověřit, že to funguje**: Použij přísnou validaci konfigurace a pak sleduj skutečné kompakce a opakované čtení po nich.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Vydávat 150k až 200k za univerzální optimum nemá oporu v primárních zdrojích.

**Vyřešené rozpory**

- Původní zadání uvádělo auto_compact_limit; současná primární dokumentace používá model_auto_compact_token_limit.

**Zdroje**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
