---
id: codex-routing-review-model
tool: codex-cli
category: model-routing
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: medium
origin: new
title_cs: "Pro /review nastav vlastní model"
---
# Pro /review nastav vlastní model

**Co to řeší**: Rutinní review běží na špičkovém modelu, který jsi použil na návrh.

**Stručně**: review_model určuje model pro /review. Bez něj reviduje model session.

**Proč to funguje**: Review běží jako samostatný subagent s vypnutými nástroji pro více agentů; jeho model určuje review_model.

**Postup**

1. Nastav model střední třídy.
2. Pro změny týkající se bezpečnosti ponech silný model.

```text
# ~/.codex/config.toml
review_model = "gpt-6.1-terra"
```

**Co tě to stojí**: Slabší recenzent přehlédne nenápadné chyby.

**Jak ověřit, že to funguje**: Spusť /review a zkontroluj model a spotřebu daného běhu.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
- [Codex source: review.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/tasks/review.rs), úroveň A, ověřeno 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
