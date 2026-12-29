---
id: grok-context-compact-threshold
tool: grok-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Kompaktuj Grok dřív než na výchozích 85 procentech"
---
# Kompaktuj Grok dřív než na výchozích 85 procentech

**Co to řeší**: Každý tah nese historii a čekání na 85 procent velkého okna znamená mnoho těžkých tahů.

**Stručně**: Na konci fáze použij /compact a u rostoucích session sniž auto_compact_threshold_percent.

**Proč to funguje**: auto_compact_threshold_percent v sekci [session] je ve výchozím stavu 85. /compact [kontext] zkompaktuje na vyžádání, /new začne načisto a /rewind vrátí dřívější tah.

**Postup**

1. Na konci fáze spusť /compact a napiš, co zachovat.
2. Na nesouvisející práci začni novou session.
3. Práh sniž jen tehdy, když dlouhé session míváš.

```text
# ~/.grok/config.toml
[session]
auto_compact_threshold_percent = 60
```

**Co tě to stojí**: Dřívější kompaktování může ztratit detaily a vynutit opakované čtení.

**Jak ověřit, že to funguje**: Po kompaktování spusť /context, ověř pokles a že klíčová omezení zůstala.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), úroveň A, ověřeno 2026-12-28
