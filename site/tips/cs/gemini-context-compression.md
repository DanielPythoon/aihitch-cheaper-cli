---
id: gemini-context-compression
tool: gemini-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Komprimuj dřív, mezi úkoly maž"
---
# Komprimuj dřív, mezi úkoly maž

**Co to řeší**: Staré kroky se posílají s každým novým požadavkem.

**Stručně**: /compress nahradí historii shrnutím; model.compressionThreshold posouvá automatický bod.

**Proč to funguje**: Automatická komprese se spouští při zlomku okna daném model.compressionThreshold (výchozí 0.5). /clear začne historii znovu.

**Postup**

1. Při změně tématu použij /clear.
2. Po dokončené fázi použij /compress.
3. Pro rutinní práci práh sniž a restartuj.

```text
{
  "model": { "compressionThreshold": 0.3 }
}
```

**Co tě to stojí**: Shrnutí ztrácí detaily; 0.3 je příklad, ne doporučení.

**Jak ověřit, že to funguje**: Porovnej /stats model před a po.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Gemini CLI command reference](https://geminicli.com/docs/reference/commands/), úroveň A, ověřeno 2026-12-28
- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), úroveň A, ověřeno 2026-12-28
