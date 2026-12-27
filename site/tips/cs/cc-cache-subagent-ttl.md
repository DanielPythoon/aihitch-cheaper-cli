---
id: cc-cache-subagent-ttl
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.242+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zvyš subagentPromptCacheTtl při pauzách subagenta nad 5 minut"
---
# Zvyš subagentPromptCacheTtl při pauzách subagenta nad 5 minut

**Co to řeší**: Dlouhé testy nebo pauzy uživatele mezi tahy subagenta nechají pětiminutovou cache vypršet a vyvolají úplný nový zápis.

**Stručně**: Subagenti mají i na předplatném výchozí 5minutové TTL; hodinové TTL brání opakovanému studenému zápisu u delších běhů.

**Proč to funguje**: Nastavení subagentPromptCacheTtl na 1h (nebo CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL=1h) prodlouží uchování prefixu subagenta.

**Postup**

1. Pro rychlá jednorázová vyhledávání ponech výchozích 5m.
2. 1h nastav jen dlouhodobým workerům, kteří mezi tahy stojí déle než 5 minut, ne každému subagentovi.
3. Sleduj poměr cache_creation_input_tokens a cache_read_input_tokens.

```text
CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL=1h claude
```

**Co tě to stojí**: Zápisy do hodinové cache mají vyšší násobek ceny než pětiminutové, pokud se subagent zavolá jen jednou.

**Jak ověřit, že to funguje**: U subagenta obnoveného po 6 minutách zkontroluj v JSON telemetrii, že jde o čtení z cache, ne o zápis od nuly.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Vyřešené rozpory**

- Jedno uživatelské hlášení naměřilo, že plošné TTL 1h pro všechny subagenty vyšlo na ceně jejich promptů o 8,6 % dráž; tady to nebylo zopakováno.

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
- [Subagent prompt-cache cost report](https://github.com/anthropics/claude-code/issues/74318), úroveň B, ověřeno 2026-12-27
