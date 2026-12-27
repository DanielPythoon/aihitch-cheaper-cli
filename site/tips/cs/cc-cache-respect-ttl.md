---
id: cc-cache-respect-ttl
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Přizpůsob rytmus práce cache TTL"
---
# Přizpůsob rytmus práce cache TTL

**Co to řeší**: Pauzy mezi těsně souvisejícími tahy přes API mohou z levného čtení cache udělat nový zápis do cache.

**Stručně**: API-backed session mívají kratší cache okno než hlavní subscription session.

**Proč to funguje**: Claude Code používá u hlavních sessions na předplatném hodinové TTL, zatímco cesty ve stylu API mají ve výchozím stavu pět minut; subagenti mají pět minut.

**Postup**

1. Zaznamenej způsob účtování.
2. Související tahy přes API řaď za sebe bez umělých prodlev.
3. Neuspěchávej review ani kontrolu správnosti jen kvůli zachování cache.

```text
# Observe cache_creation_input_tokens and cache_read_input_tokens in JSON output.
```

**Co tě to stojí**: Kvalita lidského review je důležitější než udržený zásah do cache.

**Jak ověřit, že to funguje**: Zopakuj pevně daný druhý tah v příslušném TTL i po něm a porovnej údaje o cache.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), úroveň A, ověřeno 2026-12-27
