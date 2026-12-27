---
id: codex-context-post-turn-compact
tool: codex-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Kompakci pusť po odpovědi, ne uprostřed práce"
---
# Kompakci pusť po odpovědi, ne uprostřed práce

**Co to řeší**: Automatická kompakce může přijít uprostřed úlohy a vynutit opakované čtení.

**Stručně**: model_post_turn_compact_threshold_percent spustí kompakci po finální odpovědi, když je okno takto zaplněné.

**Proč to funguje**: Klíč přijímá 0 až 100 procent použitelného okna; 0 nebo nenastavená hodnota kompakci na konci tahu vypíná. Stávající limity automatické kompakce dál platí.

**Postup**

1. Nastav ho v config.toml.
2. Začni kolem 70 a sleduj, jestli další tah nečte soubory znovu.

```text
# ~/.codex/config.toml
model_post_turn_compact_threshold_percent = 70
```

**Co tě to stojí**: Kompakce stojí tokeny a zahazuje detaily, i když jsi byl skoro hotový.

**Jak ověřit, že to funguje**: Zaplň session nad práh a potvrď, že kompakce proběhne po odpovědi.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
- [Codex source: context_window.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/session/context_window.rs), úroveň A, ověřeno 2026-12-27
