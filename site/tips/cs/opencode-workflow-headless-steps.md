---
id: opencode-workflow-headless-steps
tool: opencode
category: workflow
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Skriptované běhy omez agentem se steps"
---
# Skriptované běhy omez agentem se steps

**Co to řeší**: Skriptovaný běh se cyklí na výchozím agentovi se širokými právy.

**Stručně**: steps omezí počet kroků agenta; opencode run ho vybere přes --agent.

**Proč to funguje**: V posledním kroku se nástroje odeberou a model shrne práci. Nový vstup uživatele limit vynuluje. --auto schválí vše, co není zakázané.

**Postup**

1. Vytvoř agenta reviewer se steps a zakázanou editací.
2. Spouštěj ho přes --agent.
3. Bez zákazů nepřidávej --auto.

```text
# .opencode/agents/reviewer.md
---
description: Reviews changes
mode: all
steps: 8
permissions:
  - action: edit
    resource: "*"
    effect: deny
---
Review the current changes.

# run:
opencode run --agent reviewer "Review this diff"
```

**Co tě to stojí**: Úkol může skončit nedodělaný; steps nejsou limit peněz.

**Jak ověřit, že to funguje**: Běh skončí shrnutím a žádný soubor se nezmění.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode agents](https://opencode.ai/docs/agents), úroveň A, ověřeno 2026-12-28
- [OpenCode CLI commands](https://opencode.ai/docs/cli/commands), úroveň A, ověřeno 2026-12-28
