---
id: opencode-routing-subagent-models
tool: opencode
category: model-routing
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Agentům explore, title a compaction dej levnější model"
---
# Agentům explore, title a compaction dej levnější model

**Co to řeší**: Hledání a režie běží na drahém modelu session.

**Stručně**: Subagent bez vlastního modelu zdědí model rodičovské session.

**Proč to funguje**: agents.<name>.model nastaví model po agentech. Shrnutí při kompakci píše OpenCode modelem session, pokud nenastavíš jiný.

**Postup**

1. Identifikátory modelů vypiš přes opencode models.
2. Nejdřív nastav levný model pro explore.
3. Než přesuneš compaction, posuď výsledky.

```text
{
  "agents": {
    "explore": { "model": "provider/cheap-model" },
    "title": { "model": "provider/cheap-model" }
  }
}
```

**Co tě to stojí**: Slabší výsledky hledání nebo shrnutí; jiný model nevyužije cache session.

**Jak ověřit, že to funguje**: opencode stats --models ukáže levný model.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode agents](https://opencode.ai/docs/agents), úroveň A, ověřeno 2026-12-28
- [OpenCode compaction](https://opencode.ai/docs/compaction), úroveň A, ověřeno 2026-12-28
