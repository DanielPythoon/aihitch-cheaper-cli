---
id: agy-context-inspect-and-compact
tool: agy-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Kontroluj /context a spouštěj /compact včas před automatikou"
---
# Kontroluj /context a spouštěj /compact včas před automatikou

**Co to řeší**: Když čekáš na pozdní kompakci na pozadí, táhneš megabajty zastaralého výstupu nástrojů desítkami drahých tahů.

**Stručně**: /context ukazuje práh automatického kompaktování; včasná kontrola a /compact na konci fáze brání nafouknutí okna.

**Proč to funguje**: /context ukazuje podíly tokenů za zprávy, pravidla a MCP; /compact [message] shrne konverzaci do kontrolního bodu a potom na zprávu odpoví už se zkompaktovaným kontextem; zpráva zároveň určuje, co má souhrn zdůraznit.

**Postup**

1. Spusť /context, kdykoli session působí zpomaleně nebo po přečtení velkých souborů.
2. Na hranici fází si zapiš upravené cesty, padající testy a další kroky a pak spusť /compact, případně s tím, co zachovat, a s dalším požadavkem.
3. Když sessions pravidelně narůstají příliš, sniž práh přes AGY_CLI_AUTO_COMPACT_OVERRIDE (např. 60%).

```text
/context
/compact Keep the failing test names. Now fix the first failing test
```

**Co tě to stojí**: Příliš agresivní kompakce může zahodit jemný kontext a vynutit opakované čtení.

**Jak ověřit, že to funguje**: Hned po /compact spusť znovu /context a potvrď, že počet aktivních tokenů klesl a omezení zůstala zachovaná.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Compact command](https://antigravity.google/docs/commands/compact), úroveň A, ověřeno 2026-12-27
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices), úroveň A, ověřeno 2026-12-27
