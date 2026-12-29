---
id: grok-users-weekly-pool
tool: grok-cli
category: measurement
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Rozvrhni si týden: někomu Grok vyčerpá fond za 20 až 30 promptů"
---
# Rozvrhni si týden: někomu Grok vyčerpá fond za 20 až 30 promptů

**Co to řeší**: Když limit dojde na začátku týdne, zastaví se i práce, která nepočká.

**Stručně**: Od uživatelů: zkušenosti s týdenním limitem se hodně liší.

**Proč to funguje**: Jeden uživatel Hacker News píše, že mu zhruba 20 až 30 jednoduchých promptů na kód nebo review vyčerpá týden; jiní popisují dlouhé běhy bez dosažení limitu. Záleží na tarifu, modelu a velikosti kontextu.

**Postup**

1. Přečti /usage na začátku týdne a po prvním opravdovém úkolu.
2. Dlouhé smyčky a subagenty nech na dny s rezervou.
3. Na urgentní práci měj druhý nástroj.

```text
/usage
```

**Co tě to stojí**: Šetření zpomaluje průzkumnou práci.

**Jak ověřit, že to funguje**: Po pár úkolech odhadneš, kolik se jich do týdne vejde.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Hacker News: SuperGrok allowance in Grok Build](https://news.ycombinator.com/item?id=49796557), úroveň B, ověřeno 2026-12-28
- [Hacker News: context window and quota](https://news.ycombinator.com/item?id=49790588), úroveň B, ověřeno 2026-12-28
