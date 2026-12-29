---
id: deepseek-users-attribution-header
tool: deepseek
category: cache-economics
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Při napojení Claude Code na bránu nastav CLAUDE_CODE_ATTRIBUTION_HEADER=0"
---
# Při napojení Claude Code na bránu nastav CLAUDE_CODE_ATTRIBUTION_HEADER=0

**Co to řeší**: S vlastní base URL může každý požadavek minout cache, i když se konverzace nezměnila.

**Stručně**: Od uživatelů: proměnlivý otisk na začátku system promptu může rozbít cache prefixu.

**Proč to funguje**: Claude Code dává na začátek system promptu blok s verzí klienta a otiskem promptu. Proměnná nastavená na 0 ho vynechá. Účinek u DeepSeeku jsme neměřili.

**Postup**

1. Proměnnou nastav ve stejném shellu jako proměnné pro DeepSeek.
2. Pošli dva související požadavky.
3. V přehledu spotřeby DeepSeeku porovnej tokeny se zásahem a bez něj.

```text
export CLAUDE_CODE_ATTRIBUTION_HEADER=0
```

**Co tě to stojí**: Poskytovatel už nevidí verzi klienta.

**Jak ověřit, že to funguje**: Podíl zásahů do cache u druhého požadavku vzroste. Když byl vysoký už předtím, nic se nezmění.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [claude-code issue 50085: attribution header and caching](https://github.com/anthropics/claude-code/issues/50085), úroveň B, ověřeno 2026-12-28
- [DeepSeek API docs: Context caching](https://api-docs.deepseek.com/guides/kv_cache), úroveň A, ověřeno 2026-12-28
