---
id: grok-reading-respect-gitignore
tool: grok-cli
category: reading-strategy
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav, aby hledání v Groku přeskakovalo soubory z .gitignore"
---
# Nastav, aby hledání v Groku přeskakovalo soubory z .gitignore

**Co to řeší**: Hledání, které zasáhne node_modules, složky buildu nebo logy, vrací dlouhé výsledky, které zůstanou v kontextu.

**Stručně**: respect_gitignore je ve výchozím stavu vypnuté, takže hledání a čtení vidí i výstupy buildu.

**Proč to funguje**: respect_gitignore v sekci [tools] je ve výchozím stavu false. Při true nástroje pro hledání a čtení ignorované soubory přeskakují. GROK_RESPECT_GITIGNORE ho pro jeden proces přebije.

**Postup**

1. Přidej klíč do ~/.grok/config.toml.
2. Zkontroluj, že .gitignore pokrývá výstupy buildu, závislosti a logy.
3. Když ignorovaný soubor potřebuješ, přebij to přes GROK_RESPECT_GITIGNORE=0.

```text
# ~/.grok/config.toml
[tools]
respect_gitignore = true
```

**Co tě to stojí**: Ignorované soubory, třeba lokální přepisy, Grok nevidí, dokud volbu nevypneš.

**Jak ověřit, že to funguje**: Nech Grok vyhledat řetězec, který je jen ve složce buildu: najít by ho neměl.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
