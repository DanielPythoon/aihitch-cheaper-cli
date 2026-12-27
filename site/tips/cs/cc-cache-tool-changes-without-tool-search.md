---
id: cc-cache-tool-changes-without-tool-search
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Bez tool search nastav nástroje a MCP před první zprávou"
---
# Bez tool search nastav nástroje a MCP před první zprávou

**Co to řeší**: Drobná změna oprávnění způsobí, že další požadavek zpracuje celý prefix znovu.

**Stručně**: Když se definice nástrojů načítají předem, připojení či odebrání MCP nebo zákaz celého nástroje uprostřed session rozbije cache.

**Proč to funguje**: Když je aktivní tool search, což je na podporovaných modelech výchozí stav, seznam nástrojů se nemění a cache přežije. Bez něj (vypnutý nebo nedostupný) změněný seznam definic cache zneplatní.

**Postup**

1. Zkontroluj, jestli je tool search na tvé platformě zapnutý.
2. Pokud není, servery a zakazující pravidla zvol před startem.
3. Pravidla s rozsahem, například Bash(rm *), jsou bezpečná.

```text
# deny whole tools before the session starts, not during it
# .claude/settings.json
{
  "permissions": { "deny": ["WebFetch"] }
}
```

**Co tě to stojí**: Během session nemůžeš volně upravovat nástroje.

**Jak ověřit, že to funguje**: Sleduj cache_read_input_tokens v tahu po změně.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
