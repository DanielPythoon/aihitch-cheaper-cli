---
id: agy-reading-at-mentions-and-plan
tool: agy-cli
category: reading-strategy
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před úpravou zuž záběr přes @ zmínky, --mode plan a /grill-me"
---
# Před úpravou zuž záběr přes @ zmínky, --mode plan a /grill-me

**Co to řeší**: Vágní prompty při vibe codingu nutí agenta naslepo grepovat desítky souborů a po nedorozumění předělávat úpravy.

**Stručně**: Nasměruj agy rovnou na cílové soubory přes @cesta a nejasnosti vyřeš v --mode plan nebo /grill-me dřív, než začne přepisovat kód.

**Proč to funguje**: Zmínky přes @ předají agentovi přesnou cestu, ne obsah souboru; ten si přečte, až ho potřebuje. Plan mode předloží plán ke schválení dřív, než začne psát kód; /grill-me tě nejdřív vyzpovídá a potom v úloze pokračuje.

**Postup**

1. V prvním promptu napiš @ a vyber přesné cílové soubory nebo složky ze seznamu (ručně napsaná cesta je jen text).
2. Nejasné úlohy začínej přes agy --mode plan nebo spusť /grill-me.
3. Z plan mode přepni, až když plán odpovídá záměru.

```text
agy --mode plan -i "@src/auth.ts Explain the session check and propose the smallest fix"
```

**Co tě to stojí**: Plánovací tahy navíc znamenají u zřejmých jednořádkových oprav malou cenu předem.

**Jak ověřit, že to funguje**: Potvrď, že plán jmenuje zamýšlené soubory a před tvým schválením se žádný soubor neupraví.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: At mentions](https://antigravity.google/docs/at-mentions), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Choose an execution mode](https://antigravity.google/docs/cli/modes), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Grill-me command](https://antigravity.google/docs/commands/grill-me), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
