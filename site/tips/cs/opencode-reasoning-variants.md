---
id: opencode-reasoning-variants
tool: opencode
category: reasoning-budget
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Na jednoduché úlohy zvol nižší variantu modelu"
---
# Na jednoduché úlohy zvol nižší variantu modelu

**Co to řeší**: Triviální úkoly běží s nejvyšším uvažováním.

**Stručně**: provider/model#variant vybírá volby, třeba míru uvažování.

**Proč to funguje**: Varianty jsou pojmenované volby jednoho modelu. Ne každý model má stejné názvy a hlavní nastavení model variantu nedrží.

**Postup**

1. Zjisti varianty svého modelu.
2. Variantu nastav pro běh nebo pro agenta.

```text
opencode run --model provider/model#low "rename this function"
```

**Co tě to stojí**: Méně uvažování může u těžkých úkolů dát horší odpovědi.

**Jak ověřit, že to funguje**: Porovnej opencode stats --cost.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode models](https://opencode.ai/docs/models), úroveň A, ověřeno 2026-12-28
