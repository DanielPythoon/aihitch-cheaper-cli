---
id: cc-context-rewind-branch
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Opuštěnou větev vrať pomocí rewind"
---
# Opuštěnou větev vrať pomocí rewind

**Co to řeší**: Kompakce neúspěšného zkoumání přenese do další fáze i nepodstatné pokusy.

**Stručně**: Když je poslední směr slepý, rewind zachová užitečný cached prefix bez shrnutí odbočky.

**Proč to funguje**: Rewind obnoví dřívější bod konverzace a znovu použije prefix, který tam existoval.

**Postup**

1. Najdi poslední spolehlivý kontrolní bod.
2. Místo kompakce velké neúspěšné větve použij /rewind.
3. Znovu formuluj opravený cíl.

```text
/rewind
```

**Co tě to stojí**: Užitečné údaje z vrácených tahů musíš předem zkopírovat.

**Jak ověřit, že to funguje**: Zkontroluj, že opuštěné tahy zmizely a že cache_read_input_tokens v dalším tahu zůstává nenulové.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Interactive mode commands](https://code.claude.com/docs/en/commands), úroveň A, ověřeno 2026-12-27
