---
id: copilot-delegation-subagent-models
tool: copilot-cli
category: delegation
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Subagentům dej levnější model a hlídej /fleet"
---
# Subagentům dej levnější model a hlídej /fleet

**Co to řeší**: Paralelní agenti násobí volání modelu z hlavní session.

**Stručně**: Subagenti běží ve vlastních session a /fleet může spotřebovat víc AI kreditů.

**Proč to funguje**: /subagents nastavuje výchozí model i modely jednotlivých agentů. Subagenti nedědí hlavní konverzaci. Limity souběhu a hloubky závisí na tarifu; dokumentace uvádí na dvou místech různé výchozí hodnoty, proto si nastav vlastní.

**Postup**

1. V /subagents vyber malý výchozí model.
2. Sniž subagents.maxConcurrency a maxDepth.
3. /fleet používej jen na opravdu nezávislé části.

```text
{
  "subagents": {
    "maxConcurrency": 2,
    "maxDepth": 1
  }
}
```

**Co tě to stojí**: S menším souběhem je to pomalejší a malý model může něco přehlédnout. Nastavení platí jen pro tarify účtované podle spotřeby.

**Jak ověřit, že to funguje**: Během běhu sleduj /tasks a potom v /usage součty po modelech.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
- [Optimizing your AI usage in GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage), úroveň A, ověřeno 2026-12-28
