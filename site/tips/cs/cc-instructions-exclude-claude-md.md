---
id: cc-instructions-exclude-claude-md
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "V monorepu vyřaď cizí CLAUDE.md"
---
# V monorepu vyřaď cizí CLAUDE.md

**Co to řeší**: Do tvého kontextu se načítají pokyny nesouvisejících balíčků.

**Stručně**: claudeMdExcludes přeskočí vyhovující soubory, takže cizí pravidla nevstoupí do prefixu.

**Proč to funguje**: Vzory se porovnávají s absolutními cestami; soubory spravovaných pravidel vyloučit nejde.

**Postup**

1. Přidej vzory do .claude/settings.local.json nebo do uživatelského nastavení.
2. Soubory svého vlastního balíčku ponech.

```text
{
  "claudeMdExcludes": ["**/other-team/**/CLAUDE.md"]
}
```

**Co tě to stojí**: Můžeš přijít o společnou konvenci z vyloučeného souboru.

**Jak ověřit, že to funguje**: Spusť /context a potvrď, že vyloučené soubory v seznamu nejsou.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), úroveň A, ověřeno 2026-12-27
- [Manage Claude's memory](https://code.claude.com/docs/en/memory), úroveň A, ověřeno 2026-12-27
