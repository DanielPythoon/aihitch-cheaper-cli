---
id: codex-output-verbosity
tool: codex-cli
category: output-control
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Pro stručnou práci sniž model_verbosity"
---
# Pro stručnou práci sniž model_verbosity

**Co to řeší**: Dlouhé vysvětlování po každé změně jsou výstupní tokeny, které zaplatíš a pak je znovu čteš jako vstup.

**Stručně**: model_verbosity = low říká novějším modelům, ať odpovídají kratším textem.

**Proč to funguje**: Klíč se převádí na parametr požadavku text.verbosity; hodnoty jsou low, medium a high.

**Postup**

1. Pro rutinní práci ho nastav v profilu.
2. Když potřebuješ vysvětlit úvahu, ponech medium.

```text
# ~/.codex/quiet.config.toml
model_verbosity = "low"

codex --profile quiet
```

**Co tě to stojí**: Krátké odpovědi mohou vynechat upozornění a výhrady.

**Jak ověřit, že to funguje**: Přes codex exec --json porovnej výstupní tokeny jedné pevně dané úlohy.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
