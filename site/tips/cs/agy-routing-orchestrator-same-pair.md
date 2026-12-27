---
id: agy-routing-orchestrator-same-pair
tool: agy-cli
category: model-routing
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20 (needs 1.5.17+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Jednoagentní režim: Planner i Executor na stejném modelu"
---
# Jednoagentní režim: Planner i Executor na stejném modelu

**Co to řeší**: Malé úlohy platí za samostatný plánovací průchod a za vysoký výchozí effort přemýšlení u obou rolí.

**Stručně**: V /model stejný model a Effort pro Planner i Executor vynechá fázi plánování a provedení. Výchozí Effort je high.

**Proč to funguje**: Od 1.5.17 platí, že když pro obě role Orchestrator zvolíš stejný model a stejný Effort přemýšlení, běží úloha s jedním agentem přímo na tom modelu; rozdílné úrovně Effort zachovají dvoufázové naplánuj a proveď. Od 1.5.15 je výchozí Effort obou rolí high, pokud je k dispozici. Volba se ukládá pod orchestrator v settings.json.

**Postup**

1. Otevři /model a vyber řádek Orchestrator.
2. Planner i Executor nastav na stejný model a stejný Effort, například medium.
3. U velkých změn napříč soubory se vrať k dvoufázovému režimu.

```text
/model
# Orchestrator: Planner = Executor = <model>, Effort = medium
```

**Co tě to stojí**: Bez plánovacího průchodu může složitá práce napříč soubory potřebovat víc oprav. Orchestrator není na tarifech Free a Plus; modely a úrovně Effort závisí na tvém tarifu.

**Jak ověřit, že to funguje**: Spusť stejnou malou úlohu v obou režimech a porovnej /usage, diff a výsledek testů.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Choose a model](https://antigravity.google/docs/models), úroveň A, ověřeno 2026-12-27
