---
id: grok-workflow-disable-goal-workflows
tool: grok-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni /goal a workflows tam, kde nechceš dlouhé běhy"
---
# Vypni /goal a workflows tam, kde nechceš dlouhé běhy

**Co to řeší**: Na sdíleném stroji nebo s napjatou kvótou může jeden otevřený cíl vyčerpat týdenní fond.

**Stručně**: /goal a workflows běží mnoho kol nebo se rozvětví na subagenty.

**Proč to funguje**: /goal pracuje po kolech, dokud cíl nepovažuje za splněný; cíl jde pozastavit, ne smazat. GROK_GOAL=0 nebo [goal] enabled = false /goal odstraní, [workflows] enabled = false nebo GROK_WORKFLOWS=0 vypne workflows. --agent-budget zastropuje běh workflow.

**Postup**

1. Na sdílených strojích a v CI vypni obojí.
2. Kde je necháváš, popiš ověřitelný cílový stav.
3. Workflows spouštěj s --agent-budget.

```text
# ~/.grok/config.toml
[goal]
enabled = false
[workflows]
enabled = false
```

**Co tě to stojí**: Přijdeš o dlouhé autonomní běhy a /deep-research.

**Jak ověřit, že to funguje**: /goal se přestane nabízet a /workflows není k dispozici.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), úroveň A, ověřeno 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
