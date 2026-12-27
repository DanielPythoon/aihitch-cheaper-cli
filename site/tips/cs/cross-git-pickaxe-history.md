---
id: cross-git-pickaxe-history
tool: cross-tool
category: reading-strategy
evidence: VERIFIED
applies_from: "git 2.x (checked on 2.54.0)"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Kdy se něco změnilo, najdi přes git log -S"
---
# Kdy se něco změnilo, najdi přes git log -S

**Co to řeší**: Když se agenta zeptáš, proč nebo kdy se kód změnil, listuje logy a diffy a plní kontext nesouvisející historií.

**Stručně**: git log -S a -G vrátí přesně ty commity, které řetězec přidaly nebo odebraly. Agent nemusí číst historii soubor po souboru.

**Proč to funguje**: -S<string> vypíše commity, které mění počet výskytů řetězce; -G<regex> vypíše commity, jejichž řádky diffu odpovídají regulárnímu výrazu. V kombinaci s --oneline a cestou má odpověď pár řádků a podrobnosti dá git show na jeden commit.

**Postup**

1. Požádej agenta, aby otázky na historii začínal přes git log -S nebo -G.
2. Když to jde, omez hledání na cestu.
3. Přes git show otevři jen odpovídající commit.

```text
git log -S'featureFlag' --oneline -- src/
git log -G'timeout[[:space:]]*=' --oneline -- config/
git show <commit> -- <file>
```

**Co tě to stojí**: Najde jen textové změny; na přejmenování a přesunutou logiku je potřeba git log --follow nebo -M.

**Jak ověřit, že to funguje**: Zeptej se, kdy přibyl známý řetězec, a zkontroluj, že agent dojde ke správnému commitu jedním voláním logu.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [git-log documentation](https://git-scm.com/docs/git-log), úroveň A, ověřeno 2026-12-27
