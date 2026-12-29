---
id: grok-tools-bash-output-limit
tool: grok-cli
category: tool-layer
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Omez zachycený výstup shellu přes output_byte_limit"
---
# Omez zachycený výstup shellu přes output_byte_limit

**Co to řeší**: Upovídaný test nebo build vloží do kontextu velký blok textu, který pak nese každý další tah.

**Stručně**: Nižší strop brání tomu, aby dlouhé logy zaplnily okno.

**Proč to funguje**: output_byte_limit v sekci [toolset.bash] má výchozích 20000 bajtů zachyceného výstupu.

**Postup**

1. Dej přednost tichým přepínačům testů a filtrovanému výstupu.
2. Když logy v kontextu pořád převažují, strop sniž.
3. Plný log piš do souboru a čti jen chybovou část.

```text
# ~/.grok/config.toml
[toolset.bash]
output_byte_limit = 8000
```

**Co tě to stojí**: Příliš nízký strop skryje potřebnou chybu a vynutí opakované spuštění.

**Jak ověřit, že to funguje**: Spusť hlučný příkaz a porovnej /context se starým a novým limitem.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
