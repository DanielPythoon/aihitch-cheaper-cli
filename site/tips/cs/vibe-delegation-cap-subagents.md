---
id: vibe-delegation-cap-subagents
tool: mistral-vibe
category: delegation
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž limity subagentů z 32"
---
# Sniž limity subagentů z 32

**Co to řeší**: Široce zadaný požadavek se může rozvětvit na desítky agentů, každého s vlastním kontextem.

**Stručně**: max_subagents i max_concurrent_subagents mají výchozí hodnotu 32. enable_subagents = false delegaci vypne úplně.

**Proč to funguje**: max_subagents omezuje, kolik jich je naživu, max_concurrent_subagents, kolik jich provádí tah současně. Spuštění nad limit živých zavře toho, který čeká nejdéle.

**Postup**

1. Pro běžnou práci nastav oba na 3.
2. U malých repozitářů a úzkých úloh subagenty vypni.
3. Limit zvyšuj jen pro záměrné a změřené rozvětvení.

```text
# ~/.vibe/config.toml
max_subagents = 3
max_concurrent_subagents = 3
# or: enable_subagents = false
```

**Co tě to stojí**: Široká nezávislá práce skončí později.

**Jak ověřit, že to funguje**: VIBE_STRICT_CONFIG=1 klíče přijme; pak požádej o rozdělení na deset větví a potvrď, že neběží víc než tři.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), úroveň A, ověřeno 2026-12-27
