---
id: cross-git-sparse-checkout-scope
tool: cross-tool
category: reading-strategy
evidence: REPORTED
applies_from: "git 2.25+ (checked on 2.54.0)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Dej agentovi jen část monorepa přes sparse checkout"
---
# Dej agentovi jen část monorepa přes sparse checkout

**Co to řeší**: Ve velkém monorepu vrací každý grep, glob a výpis i zásahy z nesouvisejících balíčků.

**Stručně**: Sparse worktree obsahuje vybrané složky a k nim soubory z kořene a nadřazených složek. Vyhledávání a výpisy zůstanou malé.

**Proč to funguje**: git sparse-checkout set <dirs> omezí pracovní strom na tyto adresáře (cone mode) a ponechá i soubory v kořeni a v nadřazených složkách. Agenti hledají v tom, co je na disku, takže vidí jen tuto část, zatímco historie a ostatní větve zůstávají netknuté. Git tento příkaz označuje jako experimentální.

**Postup**

1. Vytvoř pro úlohu samostatný worktree.
2. Spusť git sparse-checkout set s balíčkem a jeho sdíleným kódem.
3. Buildy a úplné testy spouštěj v plném checkoutu nebo v CI.

```text
git worktree add ../repo-payments -b task/payments
cd ../repo-payments
git sparse-checkout set packages/payments packages/shared
```

**Co tě to stojí**: Agent nevidí závislosti mimo vybrané složky a může přehlédnout volající.

**Jak ověřit, že to funguje**: Porovnej počet zásahů grep pro běžné slovo v plném checkoutu a ve sparse worktree.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [git-sparse-checkout documentation](https://git-scm.com/docs/git-sparse-checkout), úroveň A, ověřeno 2026-12-27
