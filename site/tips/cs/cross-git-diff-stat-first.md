---
id: cross-git-diff-stat-first
tool: cross-tool
category: reading-strategy
evidence: VERIFIED
applies_from: "git 2.x (checked on 2.54.0)"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Review začni git diff --stat, pak jen podstatné soubory"
---
# Review začni git diff --stat, pak jen podstatné soubory

**Co to řeší**: Review, které začíná celým git diff, natáhne do kontextu lockfiles, generované soubory a snapshoty.

**Stručně**: Souhrn --stat má pár řádků. Agent pak otevře diff jen u relevantních souborů, ne celou změnu.

**Proč to funguje**: git diff --stat a --name-only shrnou, které soubory se změnily a jak moc; git diff -- <path> ukáže jeden soubor. Na ukázkovém commitu v našem repozitáři měl stat 105 bajtů proti 3 585 bajtům celého diffu.

**Postup**

1. Review začínej přes git diff --stat (nebo --name-only).
2. Lockfiles a generované cesty vyluč přes pathspec.
3. Vyžádej si diff souborů, na kterých záleží.

```text
git diff --stat main...HEAD
git diff main...HEAD -- . ':(exclude)package-lock.json' ':(exclude)dist/'
git diff main...HEAD -- src/auth/
```

**Co tě to stojí**: Agent může přeskočit soubor, který ve statistice vypadal nedůležitě.

**Jak ověřit, že to funguje**: Udělej stejné review oběma způsoby a zkontroluj, že cílené review najde stejné problémy.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [git-diff documentation](https://git-scm.com/docs/git-diff), úroveň A, ověřeno 2026-12-27
