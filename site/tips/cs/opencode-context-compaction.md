---
id: opencode-context-compaction
tool: opencode
category: context-hygiene
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Komprimuj dřív pomocí většího bufferu"
---
# Komprimuj dřív pomocí většího bufferu

**Co to řeší**: Dlouhá session posílá velkou historii v každém kroku.

**Stručně**: compaction.buffer je volná část okna; větší hodnota znamená dřívější kompakci.

**Proč to funguje**: Starší konverzaci nahradí shrnutí; keep.tokens určuje, kolik čerstvého textu zůstane. Verze 2 staré klíče prune a tail_turns ignoruje.

**Postup**

1. Buffer zvyšuj po krocích.
2. Ze staré konfigurace verze 1 odstraň klíče prune.

```text
{
  "compaction": { "auto": true, "buffer": "30%", "keep": { "tokens": 15000 } }
}
```

**Co tě to stojí**: Kompakce ztrácí informace a shrnutí samo stojí tokeny. Hodnoty jsou příklady.

**Jak ověřit, že to funguje**: Po kompakci klesnou vstupní tokeny na krok.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode compaction](https://opencode.ai/docs/compaction), úroveň A, ověřeno 2026-12-28
