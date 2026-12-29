---
id: gemini-reading-geminiignore
tool: gemini-cli
category: reading-strategy
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Výstupy buildu drž stranou přes .geminiignore"
---
# Výstupy buildu drž stranou přes .geminiignore

**Co to řeší**: Odkaz na složku přes @ natáhne do kontextu i generované soubory.

**Stručně**: Cesty v .geminiignore přeskočí nástroje, které ho podporují, včetně odkazů přes @.

**Proč to funguje**: Soubor používá vzory jako gitignore v kořeni projektu a čte se při startu session.

**Postup**

1. Vytvoř .geminiignore v kořeni projektu.
2. Zapiš do něj výstupy buildu, logy a dumpy.
3. Restartuj session.

```text
dist/
*.log
coverage/
```

**Co tě to stojí**: Není to bezpečnostní hranice; řídí se jím jen nástroje, které ho podporují.

**Jak ověřit, že to funguje**: Odkaž na složku přes @ a ověř, že ignorované soubory chybí.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Gemini CLI: ignoring files](https://geminicli.com/docs/cli/gemini-ignore/), úroveň A, ověřeno 2026-12-28
