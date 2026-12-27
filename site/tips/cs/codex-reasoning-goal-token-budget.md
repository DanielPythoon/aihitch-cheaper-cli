---
id: codex-reasoning-goal-token-budget
tool: codex-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Dej cílům /goal strop tokenů"
---
# Dej cílům /goal strop tokenů

**Co to řeší**: Dlouho běžící cíle dál pracují, delegují a znovu čtou kontext bez přirozeného konce.

**Stručně**: [goals] max_goal_token_budget nastaví maximum i výchozí rozpočet tokenů pro nové cíle. Započítávají se i tokeny subagentů.

**Proč to funguje**: Cíle jsou ve verzi 0.166.0 stabilní funkce. GoalsToml.max_goal_token_budget se ověřuje proti token_budget každého cíle; účtování cíle přičítá tokeny za každý tah včetně spotřeby potomků (subagentů). Cíl, který rozpočet vyčerpá, se zastaví ve stavu omezeném rozpočtem.

**Postup**

1. Změř, kolik tokenů tvůj typický cíl spotřebuje.
2. max_goal_token_budget nastav o něco výš.
3. Rozpočet konkrétního cíle zvyš, jen když usoudíš, že to za to stojí.

```text
# ~/.codex/config.toml
[goals]
max_goal_token_budget = 400000
```

**Co tě to stojí**: Cíl, který narazí na rozpočet, nechá práci nedokončenou; číslo vyber podle měření, ne odhadem.

**Jak ověřit, že to funguje**: Spusť cíl se záměrně malým rozpočtem a potvrď, že se zastaví jako omezený rozpočtem, místo aby pokračoval.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex source: config_toml.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/config/src/config_toml.rs), úroveň A, ověřeno 2026-12-27
- [Codex source: goal budget validation (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/ext/goal/src/api.rs), úroveň A, ověřeno 2026-12-27
