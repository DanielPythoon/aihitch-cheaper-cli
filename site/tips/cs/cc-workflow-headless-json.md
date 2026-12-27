---
id: cc-workflow-headless-json
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 15 min
savings: unquantified
risk: low
origin: seed
title_cs: "Pro opakovatelné úlohy použij headless JSON"
---
# Pro opakovatelné úlohy použij headless JSON

**Co to řeší**: Interaktivní sessions skrývají postupné změny promptu a ztěžují porovnávání mezi běhy.

**Stručně**: Fixní prompt a strukturovaný záznam udělají z optimalizace ceny reprodukovatelný experiment.

**Proč to funguje**: claude -p s JSON výstupem zpřístupní spotřebu, odhad ceny a údaje o tokenech po modelech.

**Postup**

1. Zmraz prompt a testovací projekt.
2. Každý běh pouštěj v čistém procesu.
3. Než spočítáš mediány, ulož surový JSON.

```text
claude -p 'YOUR FIXED TASK' --output-format json --json-schema '{"type":"object"}'
```

**Co tě to stojí**: Nové neinteraktivní běhy přicházejí o průběžné opravy v konverzaci a mohou začínat se studenou cache.

**Jak ověřit, že to funguje**: Ověř platnost JSON a k záznamu o běhu ulož verzi CLI.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
