---
id: cc-reasoning-check-after-model-change
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.354+ (Opus 5.6, Sonnet 5.6)"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Po přechodu na nový model zkontroluj effort a okno"
---
# Po přechodu na nový model zkontroluj effort a okno

**Co to řeší**: Čekáš svůj starý nízký effort nebo okno 200K a dostaneš výchozí hodnoty nového modelu.

**Stručně**: Uložený effort i okno autokompaktu se ukládají pro každý model, takže po přechodu na 5.6 platí výchozí hodnoty.

**Proč to funguje**: Effort se ukládá do modelSettings pro každý model zvlášť a uživatelský effortLevel se u Opus 5.5, Sonnet 5.5 a novějších ignoruje. Jejich výchozí effort je medium.

**Postup**

1. Po změně modelu spusť /status, /effort a /autocompact.
2. Hodnoty znovu ulož tam, kde je chceš.

```text
/status
/effort
/autocompact
```

**Co tě to stojí**: Kromě času na ověření jsme žádný podstatný kompromis nenašli.

**Jak ověřit, že to funguje**: Přečti si hodnoty, které příkazy hlásí, a blok modelSettings ve svém nastavení.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Configure models](https://code.claude.com/docs/en/model-config), úroveň A, ověřeno 2026-12-27
- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), úroveň A, ověřeno 2026-12-27
