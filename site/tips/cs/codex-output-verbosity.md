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
title_cs: "Než nastavíš model_verbosity, zkontroluj výchozí hodnotu"
---
# Než nastavíš model_verbosity, zkontroluj výchozí hodnotu

**Co to řeší**: Dlouhé vysvětlování po každé změně jsou výstupní tokeny, které zaplatíš a pak je znovu čteš jako vstup.

**Stručně**: model_verbosity řídí délku textových odpovědí, ale skoro všechny modely v katalogu 0.180.0 už mají výchozí low.

**Proč to funguje**: Klíč se převádí na parametr požadavku text.verbosity; hodnoty jsou low, medium a high.

**Postup**

1. Přes codex debug models --bundled zkontroluj default_verbosity svého modelu.
2. Pokud už je low, nastavení low nic nezmění.
3. Medium nebo high nastav, jen když potřebuješ podrobnější vysvětlení.

```text
codex debug models --bundled | jq '.models[] | {slug, default_verbosity}'

# only if your model defaults higher: ~/.codex/quiet.config.toml
model_verbosity = "low"

codex --profile quiet
```

**Co tě to stojí**: Krátké odpovědi mohou vynechat upozornění a výhrady.

**Jak ověřit, že to funguje**: Přes codex exec --json porovnej výstupní tokeny jedné pevně dané úlohy.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
- [Codex shipped model catalog (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/models-manager/models.json), úroveň A, ověřeno 2026-12-27
