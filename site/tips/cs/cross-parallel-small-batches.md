---
id: cross-parallel-small-batches
tool: cross-tool
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.238 and Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Paralelizuj jen nezávislou práci v malých batchích"
---
# Paralelizuj jen nezávislou práci v malých batchích

**Co to řeší**: Velké rodiny agentů optimalizují rychlost a přitom skrývají souhrnnou spotřebu.

**Stručně**: Fan-out zkrátí wall time, ale každý worker dostane vlastní context a může duplikovat hledání.

**Proč to funguje**: Subagenti v Claude Code začínají s vlastním kontextem (kromě forků). Subagenti MultiAgentV2 v Codexu ve výchozím stavu dědí historii rodiče; s fork_turns=none začínají načisto. Zahřívání cache a limity souběhu způsobují, že cena neroste lineárně.

**Postup**

1. Děl práci podle nezávislých oblastí dokazování, ne podle libovolného počtu souborů.
2. Kde to jde, zahřej sdílené prefixy.
3. Omez souběh a sečti spotřebu všech workerů.

```text
Use the smallest worker set that covers mutually exclusive scopes, with explicit stop conditions and a shared output schema.
```

**Co tě to stojí**: Malé dávky mohou být pomalejší než maximální rozvětvení.

**Jak ověřit, že to funguje**: Porovnej souhrnnou cenu nebo kredity, skutečný čas, duplicitně čtené soubory a kvalitu přijatého výsledku s postupným provedením.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Paralelizace závislé práce zdvojuje kontext a vytváří tahy na slučování a sjednocování.

**Zdroje**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), úroveň A, ověřeno 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
- [Codex source: multi-agent tool spec (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/tools/handlers/multi_agents_spec.rs), úroveň A, ověřeno 2026-12-27
