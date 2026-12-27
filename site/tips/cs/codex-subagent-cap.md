---
id: codex-subagent-cap
tool: codex-cli
category: delegation
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav strop concurrency"
---
# Nastav strop concurrency

**Co to řeší**: Široce zadané delegování může spustit víc workerů, než rozpočet unese.

**Stručně**: Omez současné Codex workery, aby chyba v plánu nekontrolovaně nenásobila spotřebu contextu.

**Proč to funguje**: agents.max_concurrent_threads_per_session omezuje, kolik vláken subagentů běží současně, bez počítání hlavního vlákna; max_threads je jeho starší alias.

**Postup**

1. Nastav nejmenší strop, který pokryje samostatně vymezenou práci.
2. Zvyšuj ho až po změření souhrnné spotřeby a odezvy.
3. Každé roli dej podmínku ukončení; 3 je už výchozí hodnota ve V2, takže pro další omezení jdi níž.

```text
[agents]
max_concurrent_threads_per_session = 3
```

**Co tě to stojí**: Nižší souběh prodlužuje skutečný čas.

**Jak ověřit, že to funguje**: Spusť jedno ohraničené delegování a spočítej současně běžící workery i souhrnnou spotřebu tahů.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
- [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), úroveň A, ověřeno 2026-12-27
