---
id: cc-tools-bash-inline-cap
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (setting needs 2.1.261+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž inline limit výstupu Bashe, zbytek počká v souboru"
---
# Sniž inline limit výstupu Bashe, zbytek počká v souboru

**Co to řeší**: Upovídané buildy, instalace a výpisy, které uspějí, pořád dávají do kontextu až 30 000 znaků a každý další tah je čte znovu.

**Stručně**: bashOutputMaxChars pod výchozí hranicí 30 000 znaků pošle dlouhý úspěšný výstup do souboru s krátkým náhledem. Claude ho otevře, jen když ho potřebuje.

**Proč to funguje**: Úspěšný výstup Bash nad vloženým limitem se uloží do souboru session; Claude dostane cestu a náhled do 2 000 znaků a soubor může podle potřeby číst nebo prohledávat. Ten limit nastavuje bashOutputMaxChars (v2.1.261+), omezený na 4 000 až 128 000 znaků, a způsobí, že Claude Code ignoruje BASH_MAX_OUTPUT_LENGTH. Nic se neztratí: celý výstup zůstává v souboru.

**Postup**

1. V uživatelském nebo projektovém nastavení dej bashOutputMaxChars zhruba na 8000.
2. Upovídané příkazy dál filtruj jako obvykle; limit je záchranná síť, ne filtr.
3. Když Claude u stejného příkazu pořád otevírá uložený soubor, limit pro daný projekt zvyš.

```text
// ~/.claude/settings.json
{ "bashOutputMaxChars": 8000 }
```

**Co tě to stojí**: Když Claude prostředek výstupu opravdu potřebuje, stojí ho to tah navíc s Read nebo Grep. Týká se jen úspěšných příkazů; neúspěšný výstup má vlastní výňatek do 10 000 znaků.

**Jak ověřit, že to funguje**: Spusť příkaz, který vypíše asi 20 000 znaků a uspěje; výsledek nástroje by měl místo celého textu ukázat cestu k souboru a krátký náhled.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), úroveň A, ověřeno 2026-12-27
- [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference), úroveň A, ověřeno 2026-12-27
