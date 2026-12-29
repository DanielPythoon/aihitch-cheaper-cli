---
id: deepseek-tools-web-search-tokens
tool: deepseek
category: tool-layer
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Počítej s tím, že výsledky webového hledání platíš jako tokeny"
---
# Počítej s tím, že výsledky webového hledání platíš jako tokeny

**Co to řeší**: Hledání vypadá zdarma, ale vrácené stránky zaplní kontext a platíš je v každém dalším tahu.

**Stručně**: Samotné hledání na serveru se neúčtuje, ale jeho výsledky a shrnutí ano.

**Proč to funguje**: DeepSeek podporuje webové hledání v Claude Code. Od 18. listopadu 2026 se volání hledání a načtení neúčtují, ale vrácený obsah se přidá do kontextu a účtuje jako tokeny a jeho shrnutí stojí další požadavky na model.

**Postup**

1. Na práci uvnitř repozitáře webové hledání vypni.
2. Když ho potřebuješ, ptej se úzce.
3. Po rešerši začni novou session.

```text
claude --disallowedTools "WebSearch"
```

**Co tě to stojí**: Bez hledání se model může opřít o zastaralé znalosti.

**Jak ověřit, že to funguje**: Zeptej se na něco nového: Claude Code by hledání volat neměl a vstupních tokenů bude méně.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), úroveň A, ověřeno 2026-12-28
