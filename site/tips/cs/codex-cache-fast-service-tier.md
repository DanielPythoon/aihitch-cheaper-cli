---
id: codex-cache-fast-service-tier
tool: codex-cli
category: cache-economics
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nezaměňuj rychlost za úsporu u service_tier a fast_mode"
---
# Nezaměňuj rychlost za úsporu u service_tier a fast_mode

**Co to řeší**: Globálně zapnuté fast_mode nebo service_tier = "fast" způsobí, že běžné vibe coding pálí kapacitu tarifu rychleji.

**Stručně**: Rychlé tiery vyměňují vyšší cenu či čerpání kreditů za latenci; běžný tier drží jednotkovou cenu níž.

**Proč to funguje**: service_tier a [features] fast_mode mění prioritu směrování na backendu i rychlost, jakou ubývá účtovaná částka nebo kredity.

**Postup**

1. Ve výchozích profilech nech fast_mode vypnutý.
2. Vyhrazený profil s rychlou úrovní používej jen pro časově kritické interaktivní ladění.
3. Dávkové úlohy a úlohy na pozadí nech na standardní úrovni, kde je odezva druhořadá.

```text
# ~/.codex/config.toml
[features]
fast_mode = false
```

**Co tě to stojí**: Standardní úroveň odpovídá pomaleji než fast mode.

**Jak ověřit, že to funguje**: Na srovnatelných úlohách porovnej v /status úbytek kreditů před vypnutím fast_mode a po něm.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
