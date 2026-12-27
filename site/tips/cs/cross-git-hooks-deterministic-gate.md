---
id: cross-git-hooks-deterministic-gate
tool: cross-tool
category: workflow
evidence: VERIFIED
applies_from: "git 2.x (checked on 2.54.0)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Ať git hook chytí to, co by agent hledal draze"
---
# Ať git hook chytí to, co by agent hledal draze

**Co to řeší**: Agenti nacházejí problémy s formátováním, typy a tajnými údaji pozdě, až po kontrole kódu čtením.

**Stručně**: Hook pre-commit nebo pre-push spustí lint, typy a testy se stručným výstupem. Funguje pro každé CLI i pro lidi, ještě než agent utratí tahy.

**Proč to funguje**: Git spouští hooky z core.hooksPath při commitu a pushi. Hook, který vypisuje jen neúspěšné kontroly, dává agentovi krátký deterministický signál, se kterým může pracovat, a funguje stejně v Claude Code, Codexu i agy.

**Postup**

1. Dej hook do verzované složky, například .githooks.
2. Nastav mu spustitelnost přes chmod +x a zapni ho přes git config core.hooksPath .githooks.
3. Vypisuj jen selhání a návratový kód.
4. Řekni agentovi, aby hooky nikdy neobcházel přes --no-verify.

```text
#!/bin/sh
# .githooks/pre-commit
out=$(npm run -s lint 2>&1) || { printf '%s\n' "$out" | tail -20; exit 1; }
out=$(npm run -s typecheck 2>&1) || { printf '%s\n' "$out" | tail -20; exit 1; }

# run once in the repository, not part of the hook
chmod +x .githooks/pre-commit
git config core.hooksPath .githooks
```

**Co tě to stojí**: Pomalé hooky zpomalují každý commit; těžkou sadu testů nech v CI. Agenti mohou zkusit --no-verify; zakaž to v pokynech.

**Jak ověřit, že to funguje**: Commitni soubor s chybou lintu a zkontroluj, že ho hook zablokuje s krátkou zprávou, podle které to agent dokáže opravit.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [githooks documentation](https://git-scm.com/docs/githooks), úroveň A, ověřeno 2026-12-27
