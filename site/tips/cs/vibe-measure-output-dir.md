---
id: vibe-measure-output-dir
tool: mistral-vibe
category: measurement
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Každý běh exportuj přes --output-dir"
---
# Každý běh exportuj přes --output-dir

**Co to řeší**: Bez záznamu za každý běh nepoznáš, jestli nějaká změna něco ušetřila.

**Stručně**: export.json zapíše spotřebu tokenů, cenu, počet volání modelu, důvod ukončení i platnou konfiguraci, včetně subagentů.

**Proč to funguje**: Při každém ukončení zapíše vibe -p do adresáře export.json a kopii deníku session.

**Postup**

1. Pro každý běh použij jeden adresář.
2. Porovnej aspoň tři výchozí a tři změněné běhy.
3. Exporty nedávej do veřejných repozitářů: obsahují tvoji session.

```text
vibe -p 'fixed task' --trust --output-dir runs/baseline-1
```

**Co tě to stojí**: Deník může obsahovat zdrojový kód a výstup příkazů.

**Jak ověřit, že to funguje**: Otevři runs/baseline-1/export.json a zkontroluj usage, cost_usd, steps a outcome.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
