---
id: opencode-rules-agents-md
tool: opencode
category: instruction-layer
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Počítej s tím, že se jako náhrada načte CLAUDE.md"
---
# Počítej s tím, že se jako náhrada načte CLAUDE.md

**Co to řeší**: Pravidla psaná pro jiného agenta se posílají v každé session.

**Stručně**: Kde chybí AGENTS.md, čte OpenCode CLAUDE.md, i ten globální.

**Proč to funguje**: Globální a nadřazené AGENTS.md se načtou při startu; vnořené až při čtení dané části. Proměnná prostředí vynechá všechny CLAUDE.md.

**Postup**

1. V kořeni drž krátký AGENTS.md.
2. Detaily částí přesuň do vnořených souborů.
3. Když náhrada jen přidává šum, vypni ji.

```text
opencode service set env OPENCODE_DISABLE_CLAUDE_CODE_PROMPT 1
opencode service restart
```

**Co tě to stojí**: Agent přijde o pokyny, které byly jen v CLAUDE.md.

**Jak ověřit, že to funguje**: Porovnej vstupní tokeny prvního kroku.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode instructions](https://opencode.ai/docs/instructions), úroveň A, ověřeno 2026-12-28
