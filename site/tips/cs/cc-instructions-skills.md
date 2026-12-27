---
id: cc-instructions-skills
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Postupy přesuň do skills na vyžádání"
---
# Postupy přesuň do skills na vyžádání

**Co to řeší**: Dlouhé kontrolní seznamy pro nasazení nebo review v CLAUDE.md zabírají kontext v každé úloze.

**Stručně**: Těla skills se načtou až při použití, takže specializované postupy nezatěžují ostatní session.

**Proč to funguje**: Claude vypisuje metadata skills a tělo načte až ve chvíli, kdy se skill použije.

**Postup**

1. Vyčleň jeden ucelený postup.
2. Dej skillu přesný popis, kdy se má spustit.
3. Tělo drž stručné a velké referenční materiály dej za výslovné odkazy.

```text
mkdir -p .claude/skills/release-check
$EDITOR .claude/skills/release-check/SKILL.md
```

**Co tě to stojí**: Po vyvolání zůstává tělo v kontextu dané session.

**Jak ověřit, že to funguje**: Spusť nesouvisející session a použij /context; pak skill vyvolej a potvrď, že se jeho tělo objeví až tehdy.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Extend Claude with skills](https://code.claude.com/docs/en/skills), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
