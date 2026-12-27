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
title_cs: "Věz, co upgrade udělá s cache"
---
# Věz, co upgrade udělá s cache

**Co to řeší**: Pohodlné navázání na starou session může stát víc než stručné písemné uvedení do situace.

**Stručně**: Obnovená konverzace si ve výchozím stavu nechává svůj systémový prompt; první nová konverzace po upgradu staví cache od začátku.

**Proč to funguje**: Nová verze obvykle mění systémový prompt nebo definice nástrojů, takže první nová konverzace po upgradu staví cache od začátku. Obnovená konverzace si nechává prompt, se kterým začala, dokud se nezkompaktuje. Automatická aktualizace se projeví až při dalším spuštění, nikdy uprostřed session.

**Postup**

1. Když potřebuješ stav staré session, obnov ji; samotný upgrade její systémový prompt nemění.
2. Po pauze delší než životnost cache počítej se studeným prvním tahem a porovnej obnovení s krátkou předávkou.
3. Když si chceš sám určit, kdy se upgrady projeví, nastav DISABLE_AUTOUPDATER=1 a aktualizuj ručně příkazem claude update.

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
