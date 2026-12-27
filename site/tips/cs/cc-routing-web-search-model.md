---
id: cc-routing-web-search-model
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: "Claude Code 2.1.349+"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: medium
origin: new
title_cs: "Hledání na webu nech levnějšímu modelu"
---
# Hledání na webu nech levnějšímu modelu

**Co to řeší**: Shrnování výsledků vyhledávání běží na drahém modelu, který o ně požádal.

**Stručně**: CLAUDE_CODE_WEB_SEARCH_MODEL vybere model, který hledá na webu a shrnuje výsledky.

**Proč to funguje**: Proměnná přijímá alias, ID modelu nebo inherit, v lokálních sessions.

**Postup**

1. Nastav ji na sonnet nebo menší model.
2. Důležitá tvrzení ověřuj na zdrojové stránce.

```text
export CLAUDE_CODE_WEB_SEARCH_MODEL=sonnet
```

**Co tě to stojí**: Menší model může shrnout zdroje méně věrně.

**Jak ověřit, že to funguje**: Spusť jedno vyhledávání a v /usage zkontroluj spotřebu po modelech.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
