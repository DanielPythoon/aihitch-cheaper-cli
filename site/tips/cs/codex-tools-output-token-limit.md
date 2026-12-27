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
# Nastav tool_output_token_limit a omez každý výstup nástroje

**Co to řeší**: Velké výstupy shellu, grepu nebo testů jdou do správce kontextu až do výše výchozího limitu modelu a znovu se posílají v každém dalším tahu.

**Stručně**: Klíč v config.toml přepíše výchozí ořezávání výstupů nástrojů daného modelu. Dodávaný katalog používá 10 000 tokenů.

**Proč to funguje**: tool_output_token_limit je tokenový rozpočet, který se uplatní, když se výstupy nástrojů a funkcí ukládají do správce kontextu. Pokud je nastavený, nahrazuje truncation_policy modelu. Dodávanou výchozí hodnotu ukáže codex debug models --bundled (tokens, limit 10000 u současných modelů).

**Postup**

1. Aktuální výchozí hodnotu zkontroluj přes codex debug models --bundled.
2. Dlouhý výstup příkazů přesměruj do logu a čti jen řádky s chybami.
3. Globálně nebo v profilu nastav nižší hodnotu, například 4000.
4. Pro ladění s velkými logy si nech profil s vyšší hodnotou.

```text
# ~/.codex/config.toml
tool_output_token_limit = 4000
# one run only:
codex -c tool_output_token_limit=4000  # deprecated form
```

**Co tě to stojí**: Ořezaný výstup může skrýt řádek, který model potřeboval; může pak spustit užší příkaz.

**Jak ověřit, že to funguje**: Spusť úlohu s velkým výstupem příkazu s oběma hodnotami a porovnej vstupní tokeny v událostech spotřeby z codex exec --json i to, jestli úloha pořád uspěje.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
- [Codex shipped model catalog (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/models-manager/models.json), úroveň A, ověřeno 2026-12-27
