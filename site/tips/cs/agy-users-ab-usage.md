---
id: agy-users-ab-usage
tool: agy-cli
category: measurement
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Vlastní nastavení si porovnej přes agy -p \"/usage\""
---
# Vlastní nastavení si porovnej přes agy -p "/usage"

**Co to řeší**: Cizí rady závisí na jejich verzi, modelu a repozitáři.

**Stručně**: Od uživatelů: místo obecných rad si přečti kvótu před stejným úkolem a po něm.

**Proč to funguje**: Uživatelé porovnávají stav kvóty kolem pevně daného úkolu. Procenta jsou hrubá a souběžné session je zkreslují.

**Postup**

1. Vyber jeden malý opakovatelný úkol.
2. Zavři ostatní session agy.
3. Přečti kvótu, spusť úkol s jednou změnou a přečti ji znovu.

```text
agy -p "/usage" --output-format json
```

**Co tě to stojí**: Samotný test čerpá kvótu.

**Jak ověřit, že to funguje**: Každou variantu zopakuj aspoň dvakrát a porovnávej rozdíl, ne jedno čtení.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [antigravity-cli issue 1890: measuring quota with /usage](https://github.com/google-antigravity/antigravity-cli/issues/1890), úroveň B, ověřeno 2026-12-28
