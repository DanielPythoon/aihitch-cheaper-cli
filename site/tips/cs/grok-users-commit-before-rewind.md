---
id: grok-users-commit-before-rewind
tool: grok-cli
category: workflow
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: community
title_cs: "Před úpravami od Groku commitni, teprve pak vracej"
---
# Před úpravami od Groku commitni, teprve pak vracej

**Co to řeší**: Obnovení checkpointu může smazat i tvoje ruční úpravy a pushe ani externí akce nevrátí.

**Stručně**: Od uživatelů: jeden návod varuje, že /rewind zahodí necommitnuté úpravy.

**Proč to funguje**: Vývojářský návod uvádí, že /rewind trvale zahodí necommitnuté úpravy a checkpointy vracejí jen lokální soubory. Když se session rozjede špatně, doporučuje zastavit, projít git diff a poslat kratší zadání místo dohadování.

**Postup**

1. Před úkolem commitni, klidně jako WIP.
2. Když agent sejde z cesty, zastav ho a přečti git diff.
3. Vrať se a zadej úkol znovu, kratší a přesnější.

```text
git add -A && git commit -m "wip: before agent"
git diff --stat
```

**Co tě to stojí**: WIP commity je potřeba potom uklidit.

**Jak ověřit, že to funguje**: git log ukazuje tvůj záchytný bod, ke kterému se vrátíš, ať agent udělá cokoli.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Flavio Copes: Grok Build guide](https://flaviocopes.com/grok-build/), úroveň B, ověřeno 2026-12-28
- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), úroveň A, ověřeno 2026-12-28
