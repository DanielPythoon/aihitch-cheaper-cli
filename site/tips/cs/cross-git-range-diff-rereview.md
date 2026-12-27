---
id: cross-git-range-diff-rereview
tool: cross-tool
category: reading-strategy
evidence: REPORTED
applies_from: "git 2.19+ (checked on 2.54.0)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Opakovaný review jen změn přes git range-diff"
---
# Opakovaný review jen změn přes git range-diff

**Co to řeší**: Druhé kolo review čte znovu diff celé větve, i když se změnilo jen několik commitů.

**Stručně**: Po rebase nebo opravách git range-diff ukáže, jak se každý commit změnil mezi dvěma verzemi větve. Agent nemusí dělat review všeho znovu.

**Proč to funguje**: git range-diff porovná dva rozsahy commitů, spáruje si odpovídající commity a vypíše jen rozdíly mezi jejich záplatami. Je postavený přesně pro tento krok opakovaného review.

**Postup**

1. Ponech si starý vrchol větve (vzdálenou větev nebo tag).
2. Spusť git range-diff old...new.
3. Požádej agenta, aby zkontroloval jen změněné dvojice.

```text
git range-diff origin/feature...feature
# or explicitly:
git range-diff main..<old-tip> main..<new-tip>
```

**Co tě to stojí**: Na formát výstupu je potřeba si zvyknout; dej agentovi jeden příklad.

**Jak ověřit, že to funguje**: Udělej jednu opravu ve zkontrolované větvi a ověř, že range-diff ukáže jen tento commit.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [git-range-diff documentation](https://git-scm.com/docs/git-range-diff), úroveň A, ověřeno 2026-12-27
