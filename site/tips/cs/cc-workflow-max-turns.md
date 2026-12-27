---
id: cc-workflow-max-turns
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (flag documented; not listed in claude --help)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Omez počet tahů v headless bězích"
---
# Omez počet tahů v headless bězích

**Co to řeší**: Úloha v CI nebo cronu narazí na neřešitelný krok, zkouší to dál a v každém tahu znovu čte celý kontext, dokud nevyprší čas.

**Stručně**: claude -p --max-turns N nebo CLAUDE_CODE_MAX_TURNS zastaví skriptovaný běh, který by jinak dokola zkoušel úkol, jenž nedokončí.

**Proč to funguje**: --max-turns omezuje počet agentních tahů v print mode, ve výchozím stavu bez limitu. CLAUDE_CODE_MAX_TURNS platí stejný strop, když přepínač nepředáš; když jsou nastavené obě, vyhrává přepínač a hodnota, která není kladné celé číslo, zastaví Claude Code už při startu. Doplňuje --max-budget-usd, které omezuje dolary, ne tahy.

**Postup**

1. Změř, kolik tahů tvoje skriptovaná úloha běžně potřebuje.
2. Strop nastav zhruba na dvojnásobek.
3. Běh, který strop vyčerpá, ber ve skriptu jako selhání a zkontroluj ho.

```text
claude -p --max-turns 12 "Fix the failing lint errors in src/"
# or for every run in this shell:
export CLAUDE_CODE_MAX_TURNS=12
```

**Co tě to stojí**: Příliš nízký strop zastaví zdravý běh v polovině a může nechat rozdělanou úpravu. Funguje jen v print mode.

**Jak ověřit, že to funguje**: Zadej běhu nesplnitelnou úlohu se stropem 3 a potvrď, že skončí po třech tazích s neúspěšným výsledkem.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference), úroveň A, ověřeno 2026-12-27
- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
