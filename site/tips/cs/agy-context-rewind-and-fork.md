---
id: agy-context-rewind-and-fork
tool: agy-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Slepé uličky utni přes Esc, /rewind a /fork"
---
# Slepé uličky utni přes Esc, /rewind a /fork

**Co to řeší**: Nechat agenta dál ladit špatnou cestou nebo shrnovat neúspěšné pokusy plýtvá kvótou i přesností budoucího kontextu.

**Stručně**: Zastav zacyklení včas přes Esc a slepou větev vrať přes /rewind, který vrátí i změny v souborech. /fork kopíruje jen konverzaci, ne soubory.

**Proč to funguje**: /rewind vrátí konverzaci zpět a v CLI zruší i změny souborů provedené po tom bodě. Dvojí Esc v prázdném promptu umí vrátit jen konverzaci a soubory nechat. /fork naklonuje vlákno konverzace, ne tvůj checkout v Gitu.

**Postup**

1. Stiskni Esc hned, jak agy začne prohledávat nepodstatné adresáře.
2. Po neúspěšném přístupu použij /rewind místo /compact; úpravy, které chceš zachovat, nejdřív commitni nebo zkopíruj.
3. Než zkusíš spekulativní refaktoring, založ větev nebo worktree v Gitu; samotný /fork soubory neoddělí.

```text
# commit or copy the edits you want to keep first
/rewind
# Or branch the conversation (the files stay shared):
/fork
```

**Co tě to stojí**: /rewind vrátí úpravy souborů provedené po vybrané zprávě. Každé užitečné zjištění z vrácené větve musíš před rewind uložit do poznámky.

**Jak ověřit, že to funguje**: Po /rewind zkontroluj /context a potvrď, že stopy po opuštěných voláních nástrojů zmizely.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations), úroveň A, ověřeno 2026-12-27
