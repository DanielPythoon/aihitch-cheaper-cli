---
id: cc-tools-failing-output-to-file
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Dlouhý log padajícího příkazu ulož do souboru sám"
---
# Dlouhý log padajícího příkazu ulož do souboru sám

**Co to řeší**: Padající build nebo sada testů s dlouhým logem schová skutečnou chybu ve vyříznutém prostředku, takže Claude spustí celý příkaz znovu, aby ji viděl.

**Stručně**: Padající příkaz dostane jen výřez začátku a konce, zhruba 10 000 znaků, a žádnou cestu k souboru. Střed logu se ztratí.

**Proč to funguje**: Claude Code bere nenulový návratový kód jako selhání (kód 1 je neškodný jen u grep, rg, find, diff, test, git diff, git grep a několika dalších) a ukáže nejvýš asi 10 000 znaků ze začátku a konce, bez uloženého souboru. Když si log přesměruješ sám a vypíšeš návratový kód a grep na chyby, zůstane celý log na disku a do kontextu jdou jen užitečné řádky.

**Postup**

1. Požádej Claude, nebo dej do CLAUDE.md jeden řádek, aby dlouhé buildy a testy spouštěl s výstupem přesměrovaným do logu.
2. Vypisuj návratový kód a chybové řádky, ne celý log.
3. Nech Claude otevřít log přes Read nebo Grep, jen když výňatek nestačí.

```text
npm test > .claude-test.log 2>&1; echo "exit=$?"; grep -nE 'FAIL|Error|error:' .claude-test.log | head -40
# CLAUDE.md: Run long test suites with output redirected to a log file; show exit code and error lines.
```

**Co tě to stojí**: Vzor pro grep, který nesedí na formát chyb projektu, selhání skryje; uprav ho podle použité technologie. Přidej log do .gitignore.

**Jak ověřit, že to funguje**: Rozbij jeden test ve velké sadě; Claude by měl z řádků od grep pojmenovat padající test, aniž by sadu spouštěl znovu.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
