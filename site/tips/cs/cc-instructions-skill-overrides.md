---
id: cc-instructions-skill-overrides
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Málo používané skilly sbal přes skillOverrides"
---
# Málo používané skilly sbal přes skillOverrides

**Co to řeší**: Každý tah s sebou nese popisy skills, které se skoro nikdy nepoužívají.

**Stručně**: name-only vyřadí popis skillu z výpisu. user-invocable-only ho před Claudem skryje, ale lomítkový příkaz zůstane.

**Proč to funguje**: skillOverrides mění, co Claude vidí, bez úprav SKILL.md; hodnoty jsou on, name-only, user-invocable-only a off.

**Postup**

1. Ručně spouštěné postupy nastav na user-invocable-only.
2. Zřídka používané pomocníky nastav na name-only.
3. Nabídka /skills zapisuje totéž nastavení.

```text
{
  "skillOverrides": {
    "deploy": "user-invocable-only",
    "legacy-context": "name-only"
  }
}
```

**Co tě to stojí**: Skill, který Claude vidí bez popisu, si vybere méně pravděpodobně.

**Jak ověřit, že to funguje**: V nové session porovnej řádek se skills v /context.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), úroveň A, ověřeno 2026-12-27
- [Extend Claude with skills](https://code.claude.com/docs/en/skills), úroveň A, ověřeno 2026-12-27
