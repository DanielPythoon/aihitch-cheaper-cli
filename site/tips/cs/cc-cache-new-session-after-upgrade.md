---
id: cc-cache-new-session-after-upgrade
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Po upgradu začni novou session"
---
# Po upgradu začni novou session

**Co to řeší**: Pohodlné navázání na starou session může stát víc než stručné písemné uvedení do situace.

**Stručně**: Obnovení dlouhé konverzace z doby před upgradem může vynutit cold reprocess kvůli změně system promptu.

**Proč to funguje**: Aktualizace Claude Code mohou změnit systémový prefix, takže předchozí klíč cache už neodpovídá.

**Postup**

1. Před aktualizací ulož krátkou předávku.
2. Po aktualizaci spusť novou session.
3. Na starou navazuj, jen když by obnovení jejího stavu stálo víc.
4. Když chceš, aby aktualizace přicházely mezi úlohami a ne uprostřed dlouhé session, nastav DISABLE_AUTOUPDATER=1 a aktualizuj ručně příkazem claude update.

```text
claude --version
claude
# control when upgrades apply:
export DISABLE_AUTOUPDATER=1
claude update
```

**Co tě to stojí**: Nová session si musí podstatný stav znovu sestavit. S vypnutým automatickým aktualizátorem přijdou bezpečnostní opravy a opravy chyb až po ruční aktualizaci.

**Jak ověřit, že to funguje**: Porovnej čtení z cache v prvním tahu u obnovené staré session a u nové session s předávkou.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
