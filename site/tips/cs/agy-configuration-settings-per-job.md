---
id: agy-configuration-settings-per-job
tool: agy-cli
category: configuration
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Levné nastavení pro jednu úlohu přes --settings"
---
# Levné nastavení pro jednu úlohu přes --settings

**Co to řeší**: Skripty, které kvůli levnějšímu modelu upravují sdílený settings.json, změní i každou interaktivní session.

**Stručně**: agy --settings přijme JSON nebo soubor s klíči settings.json jen pro tuto session a nikdy ho neuloží.

**Proč to funguje**: --settings použije klíče settings.json pro jednu session, aniž by je zapsal. Volba orchestrátoru z /model patří mezi klíče, které přijímá, takže headless úloha běžící v režimu Orchestrator může použít levnější nastavení, zatímco tvoje interaktivní výchozí zůstane beze změny.

**Postup**

1. Zkopíruj příslušné klíče ze svého settings.json do souboru úlohy.
2. Ve skriptu soubor předej přes --settings.
3. Sdílený settings.json nech pro interaktivní práci.

```text
agy --settings ./agy-job-settings.json -p "Summarize today's failing tests" --output-format json
```

**Co tě to stojí**: Názvy klíčů musí odpovídat schématu settings.json; zkopíruj je z vlastního souboru, nehádej je.

**Jak ověřit, že to funguje**: Stejný soubor s nastavením spusť v interaktivní session, zkontroluj, že stavový řádek ukazuje očekávaný model, a potvrď, že se settings.json nezměnil.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
