---
id: cc-cache-main-ttl-1h
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (setting needs 2.1.242+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Při pauzách v API session použij hodinovou cache"
---
# Při pauzách v API session použij hodinovou cache

**Co to řeší**: Kontrola diffu nebo schůzka delší než pět minut udělá z dalšího tahu úplný zápis konverzace do cache.

**Stručně**: Na API klíči, cloudu a usage credits vydrží cache hlavní konverzace pět minut. promptCacheTtl 1h ji udrží přes přestávky.

**Proč to funguje**: promptCacheTtl ("5m" nebo "1h", v2.1.242+) nastavuje TTL hlavní konverzace; předplatná v rámci spotřeby tarifu už hodinu mají. Hodinové zápisy stojí víc než pětiminutové, takže se to vyplatí, jen když se opravdu vracíš po více než pěti minutách.

**Postup**

1. Nejdřív zkontroluj způsob účtování; u předplatného v rámci spotřeby tarifu je to už výchozí stav.
2. Pro sessions s přirozenými pauzami nastav promptCacheTtl na 1h.
3. Pro krátké skriptované dávky ponech výchozích 5m.

```text
// .claude/settings.json
{ "promptCacheTtl": "1h" }
# or for one run:
CLAUDE_CODE_PROMPT_CACHE_TTL=1h claude
```

**Co tě to stojí**: U krátkých dávek je vyšší cena hodinového zápisu vyhozená.

**Jak ověřit, že to funguje**: Udělej mezi dvěma tahy desetiminutovou pauzu a porovnej cache_creation_input_tokens s nastavením a bez něj.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Claude Code settings](https://code.claude.com/docs/en/settings), úroveň A, ověřeno 2026-12-27
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), úroveň A, ověřeno 2026-12-27
