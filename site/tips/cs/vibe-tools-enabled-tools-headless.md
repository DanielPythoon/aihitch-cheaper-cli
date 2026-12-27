---
id: vibe-tools-enabled-tools-headless
tool: mistral-vibe
category: tool-layer
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Neinteraktivním běhům dej jen potřebné nástroje"
---
# Neinteraktivním běhům dej jen potřebné nástroje

**Co to řeší**: CI úloha s sebou nese definice nástrojů, které nikdy nevolá, a může do nich zabloudit.

**Stručně**: V headless režimu --enabled-tools vypne všechny ostatní nástroje.

**Proč to funguje**: Přepínač lze opakovat; --disabled-tools po něm odebere další nástroje.

**Postup**

1. Vyjmenuj nástroje, které úloha potřebuje.
2. Úlohu jednou vyzkoušej a seznam pak nech ve skriptu.

```text
vibe -p 'run tests and fix failures' --trust --enabled-tools bash --enabled-tools read_file --enabled-tools edit
```

**Co tě to stojí**: Chybějící nástroj způsobí, že běh selže nebo ho bude obcházet.

**Jak ověřit, že to funguje**: V export.json si přečti platnou konfiguraci.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), úroveň A, ověřeno 2026-12-27
