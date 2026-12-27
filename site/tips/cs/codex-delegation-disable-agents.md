---
id: codex-delegation-disable-agents
tool: codex-cli
category: delegation
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni multi-agent, nebo ho zastropuj"
---
# Vypni multi-agent, nebo ho zastropuj

**Co to řeší**: Delegování se v jedné úloze může rozrůst do mnoha vnořených agentů.

**Stručně**: [agents] enabled = false odstraní nástroje pro agenty. max_concurrent_threads_per_session je zastropuje.

**Proč to funguje**: Spouštěná vlákna řídí tabulka agents. Zapnuté nastavení features.multi_agent_v2 má přednost před enabled a V2 ignoruje max_depth.

**Postup**

1. Pro úzké úlohy agenty vypni.
2. Jinak nastav strop 3 nebo nižší; 3 je už výchozí hodnota ve V2.
3. V codex debug prompt-input zkontroluj, že nástroje zmizely.

```text
[agents]
enabled = false
# or:
# max_concurrent_threads_per_session = 3
```

**Co tě to stojí**: Nezávislá práce běží po jednom kroku.

**Jak ověřit, že to funguje**: Porovnej codex debug prompt-input s klíčem a bez něj.

**Doklad úspory**: nevyčíslená; Na 0.174.0 zmenšilo enabled = false v testovacím nastavení vykreslený vstup zhruba o 12 000 bajtů.

**Kontrola kvality**: neuplatňuje se

**Vyřešené rozpory**

- Jedno uživatelské hlášení popisuje 74 subagentů a 5,39 miliardy zaznamenaných tokenů v jediné úloze; tady to nebylo zopakováno.

**Zdroje**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
- [Codex runaway delegation report](https://github.com/openai/codex/issues/38989), úroveň B, ověřeno 2026-12-27
