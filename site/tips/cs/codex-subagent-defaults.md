---
id: codex-subagent-defaults
tool: codex-cli
category: model-routing
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Dej Codex subagentům levnější defaulty"
---
# Dej Codex subagentům levnější defaulty

**Co to řeší**: Rutinní delegované prohledávání může zdědit špičkový nadřazený model a vysoký rozpočet uvažování.

**Stručně**: Nastav default_subagent_model a default_subagent_reasoning_effort nezávisle na parentovi.

**Proč to funguje**: Tabulka [agents] nabízí výslovné nastavení výchozího modelu a effortu pro spouštěné role.

**Postup**

1. Pro deterministické role jen pro čtení zvol menší současný model.
2. Nastav nízké nebo střední uvažování.
3. Náročné specializované role přepiš jednotlivě.

```text
[agents]
default_subagent_model = "gpt-6-luna"
default_subagent_reasoning_effort = "low"
```

**Co tě to stojí**: Slabá výchozí volba může snížit úplnost delegovaného hledání a zvýšit počet opakování.

**Jak ověřit, že to funguje**: Spusť roli jen pro čtení a zkontroluj její model a spotřebu; otestuj ji na obtížných případech pojmenování v repozitáři.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
- [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), úroveň A, ověřeno 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
