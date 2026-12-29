---
id: agy-users-compact-override-200k
tool: agy-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Posuň bod kompaktování přes AGY_CLI_AUTO_COMPACT_OVERRIDE"
---
# Posuň bod kompaktování přes AGY_CLI_AUTO_COMPACT_OVERRIDE

**Co to řeší**: Automatické kompaktování kolem 140 až 150 tisíc tokenů podle hlášení způsobovalo, že agent uprostřed úkolu zapomněl omezení.

**Stručně**: Od uživatelů: kdo naráží na brzké kompaktování, nastavuje práh absolutním číslem.

**Proč to funguje**: Komentující v issue 878 nastavuje AGY_CLI_AUTO_COMPACT_OVERRIDE=200K. Zkušenosti se liší: další komentář říká, že pro ACP nefunguje, a odpověď na fóru Googlu tehdy uváděla, že práh nastavit nejde.

**Postup**

1. Proměnnou nastav v shellu před spuštěním agy.
2. Restartuj agy a práh zkontroluj v /context.
3. Vyšší hodnota drží víc historie, nižší posílá méně v každém tahu.

```text
export AGY_CLI_AUTO_COMPACT_OVERRIDE=200K
```

**Co tě to stojí**: Vyšší práh posílá v každém tahu víc tokenů.

**Jak ověřit, že to funguje**: Práh v /context se změní. Když ne, tvoje verze proměnnou ignoruje.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [antigravity-cli issue 878: auto-compaction threshold](https://github.com/google-antigravity/antigravity-cli/issues/878), úroveň B, ověřeno 2026-12-28
