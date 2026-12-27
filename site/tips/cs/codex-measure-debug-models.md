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
title_cs: "Výchozí hodnoty modelů čti offline přes codex debug models"
---
# Výchozí hodnoty modelů čti offline přes codex debug models

**Co to řeší**: Lidé ladí nastavení, která už jsou výchozí, nebo přehlédnou výchozí hodnotu, která potichu stojí víc.

**Stručně**: codex debug models vypíše katalog modelů jako JSON bez volání API: kontextové okno, ořezávání, verbosity a reasoning summary.

**Proč to funguje**: Katalog je ModelInfo, které obsahuje lokální build. Ukazuje například, že současné modely ořezávají výstup nástrojů na 10 000 tokenů a mají výchozí nízkou verbositu, takže nastavit tyto hodnoty znovu nic nezmění.

**Postup**

1. Spusť ho po každé aktualizaci.
2. Porovnej výchozí hodnoty se svým config.toml a smaž přepsání, která je jen opakují.
3. JSON ulož k měřením.

```text
codex debug models > codex-models.json
jq '.models[] | {slug, context_window, truncation_policy, default_verbosity}' codex-models.json
```

**Co tě to stojí**: Lokální katalog se může lišit od toho, co uplatní server; potvrď to skutečným během.

**Jak ověřit, že to funguje**: Příkaz skončí s kódem 0 bez útraty za síťové volání; porovnej některé pole s výstupem codex exec --json ze skutečné session.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli), úroveň A, ověřeno 2026-12-27
- [Codex source: model_info.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/models-manager/src/model_info.rs), úroveň A, ověřeno 2026-12-27
