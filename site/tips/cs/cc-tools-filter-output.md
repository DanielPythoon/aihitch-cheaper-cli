---
id: cc-tools-filter-output
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Obří logy filtruj před vstupem do contextu"
---
# Obří logy filtruj před vstupem do contextu

**Co to řeší**: Neomezený výstup testů a buildu se v dalších tazích stává opakovaným vstupem.

**Stručně**: Modelu dej chyby a okolní důkazy, ne megabajty úspěšného výstupu.

**Proč to funguje**: Lokální hooky nebo shellové filtry mohou výstup zmenšit dřív, než se připojí do kontextu modelu.

**Postup**

1. Zachovej návratový kód, chyby, varování a krátký konec výstupu.
2. Celý log zapiš do souboru mimo prompt.
3. Řekni Claude, kde celý log v případě potřeby najde.

```text
your-test-command > full-output.log 2>&1
rc=$?
grep -niE 'error|warning|fail|panic' full-output.log | head -n 50
tail -n 20 full-output.log
echo "exit=$rc"
(exit $rc)
```

**Co tě to stojí**: Přehnané filtrování může odstranit řádek s příčinou. Roury musí zachovat návratový kód původního příkazu.

**Jak ověřit, že to funguje**: Potvrď, že filtrovaný příkaz zachová selhání a že se celý log dá dohledat.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Slepé ořezávání výstupu bez zachování chyb může snížit tokeny i správnost zároveň.

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
