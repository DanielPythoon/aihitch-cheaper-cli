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
# Vypni webové hledání tam, kde nic nepřidá

**Co to řeší**: Výsledky vyhledávání jsou vstupní tokeny; u refaktoringu a lokálních oprav odpověď změní jen zřídka.

**Stručně**: web_search = "disabled" v config.toml má přednost před feature flagy. Přes profily ho necháš zapnuté jen tam, kde je potřeba.

**Proč to funguje**: Codex určuje režim webového vyhledávání nejdřív z výslovného klíče web_search (disabled, cached, indexed nebo live) a potom ze zastaralých funkcí web_search_cached a web_search_request. --search zapne pro běh živé vyhledávání.

**Postup**

1. V souboru profilu, například ~/.codex/local.config.toml, nastav web_search = "disabled".
2. Nech si profil pro rešerši s vyhledáváním cached nebo live.
3. Pro jednorázový běh, který potřebuje čerstvou dokumentaci, použij --search.

```text
# ~/.codex/local.config.toml
web_search = "disabled"

codex --profile local
```

**Co tě to stojí**: Bez vyhledávání Codex nemůže zkontrolovat aktuální dokumentaci a může se spolehnout na zastaralé znalosti.

**Jak ověřit, že to funguje**: S lokálním profilem polož otázku, která by běžně vyvolala vyhledávání, a potvrď, že se neobjeví žádné volání nástroje pro web search.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Tabulka [profiles.local] v config.toml už nefunguje: současný Codex ji odmítne a chce local.config.toml.

**Zdroje**

- [Codex source: core config resolution (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/config/mod.rs), úroveň A, ověřeno 2026-12-27
- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
- [Codex source: profile loading (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/config/src/loader/mod.rs), úroveň A, ověřeno 2026-12-27
- [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli), úroveň A, ověřeno 2026-12-27
