---
id: agy-budget-ai-credits-off
tool: agy-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Antigravity CLI 1.6.4"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nech useG1Credits vypnuté, pokud nechceš utrácet AI kredity"
---
# Nech useG1Credits vypnuté, pokud nechceš utrácet AI kredity

**Co to řeší**: Po vyčerpání kvóty tarifu může dlouhý běh agenta pokračovat za AI kredity, aniž by sis útraty všiml.

**Stručně**: useG1Credits určuje, jestli po vyčerpání kvóty tarifu běží požadavky dál za placené AI kredity.

**Proč to funguje**: useG1Credits v settings.json je ve výchozím stavu false. Když je true, po vyčerpání kvóty tarifu se požadavky platí AI kredity. Přečerpání jde zapnout i z okna o vyčerpaném limitu. Pro firemní účty volba není.

**Postup**

1. Otevři ~/.gemini/antigravity-cli/settings.json a zkontroluj useG1Credits.
2. Pro bezobslužnou a průzkumnou práci ho nech na false.
3. Než ho zapneš, podívej se přes /credits na zůstatek.

```text
{
  "useG1Credits": false
}
```

**Co tě to stojí**: Na limitu práce stojí do obnovení kvóty, pokud kredity nezapneš.

**Jak ověřit, že to funguje**: S vypnutou volbou a vyčerpanou kvótou agy ukáže okno o limitu a za kredity nepokračuje. Porovnej /credits před session a po ní.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-28
- [Antigravity docs: Plans](https://antigravity.google/docs/plans), úroveň A, ověřeno 2026-12-28
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-28
