---
id: gemini-rules-memory-and-tree
tool: gemini-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zkontroluj GEMINI.md a strom složek v prvním požadavku"
---
# Zkontroluj GEMINI.md a strom složek v prvním požadavku

**Co to řeší**: Posílá se každý GEMINI.md z hierarchie a k tomu strom složky.

**Stručně**: /memory show vypíše vše spojené; context.includeDirectoryTree jde vypnout.

**Proč to funguje**: Obsah paměti vzniká spojením hierarchických souborů. includeDirectoryTree je ve výchozím stavu true a přidává do prvního požadavku strom pracovní složky.

**Postup**

1. Spusť /memory show a smaž, co už neplatí.
2. Zřídka potřebné detaily přesuň do souborů, které agent čte na vyžádání.
3. Ve velkém repu zkus strom vypnout.

```text
{
  "context": { "includeDirectoryTree": false }
}
```

**Co tě to stojí**: Bez stromu může model utratit volání nástrojů za hledání struktury.

**Jak ověřit, že to funguje**: V nové session porovnej vstupní tokeny v /stats model.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Gemini CLI command reference](https://geminicli.com/docs/reference/commands/), úroveň A, ověřeno 2026-12-28
- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), úroveň A, ověřeno 2026-12-28
