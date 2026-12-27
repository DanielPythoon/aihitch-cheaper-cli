---
id: cc-instructions-lean-claude-md
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž CLAUDE.md stručný a faktický"
---
# Drž CLAUDE.md stručný a faktický

**Co to řeší**: Velký soubor s pokyny, který se načítá vždy, platíš a model ho zpracovává v každé session.

**Stručně**: Celý soubor se načítá při startu; postupy a duplikovaná dokumentace patří jinam.

**Proč to funguje**: Claude Code načítá CLAUDE.md do kontextu; oficiální doporučení cílí na méně než 200 řádků.

**Postup**

1. Ponech stálé příkazy, konvence a neočividná omezení.
2. Smaž text, který si Claude dokáže odvodit z repozitáře.
3. Opakovatelné postupy přesuň do skills.

```text
wc -l CLAUDE.md
# Then run /doctor inside Claude Code.
```

**Co tě to stojí**: Přehnané ořezání může vést k drahému znovuobjevování nebo chybným úpravám.

**Jak ověřit, že to funguje**: Spusť /context a /doctor a pak ověř, že každý zbylý řádek mění chování agenta.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Vyřešené rozpory**

- Kontrolovaná studie zjistila, že pečlivě vybrané pokyny v repozitáři snížily dobu běhu i výstupní tokeny; cílem jsou stručné a užitečné pokyny, ne žádné pokyny.

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Manage Claude's memory](https://code.claude.com/docs/en/memory), úroveň A, ověřeno 2026-12-27
- [Extend Claude with skills](https://code.claude.com/docs/en/skills), úroveň A, ověřeno 2026-12-27
