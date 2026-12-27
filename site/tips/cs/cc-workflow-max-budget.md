---
id: cc-workflow-max-budget
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zastropuj útratu přes --max-budget-usd a vypni ukládání historie"
---
# Zastropuj útratu přes --max-budget-usd a vypni ukládání historie

**Co to řeší**: Autonomní smyčky v CI nebo cron skriptech mohou nečekaně spálit peníze za API, když se test opakuje donekonečna.

**Stručně**: --max-budget-usd nastaví dolarový strop pro API volání v režimu -p a --no-session-persistence session neukládá.

**Proč to funguje**: Oba přepínače fungují jen s --print; rozpočet omezuje odhadovanou útratu za API v daném běhu.

**Postup**

1. U běhů -p bez dohledu vždy přidej --max-budget-usd.
2. Když úlohu nikdy neobnovuješ, přidej --no-session-persistence.
3. Pamatuj, že odhady podle ceníku platí před individuálními firemními slevami.

```text
claude -p --max-budget-usd 0.50 --no-session-persistence --output-format json 'Audit staged diff'
```

**Co tě to stojí**: Dosažení rozpočtu zastaví práci uprostřed úlohy a zbývající kontroly se nedokončí. Běh s --no-session-persistence nelze obnovit.

**Jak ověřit, že to funguje**: Zkontroluj stav výsledku v JSON a že total_cost_usd zůstává pod nastaveným limitem.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
