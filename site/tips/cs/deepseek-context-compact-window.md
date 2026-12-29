---
id: deepseek-context-compact-window
tool: deepseek
category: context-hygiene
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav menší okno pro kompaktování, než má ukázka DeepSeeku"
---
# Nastav menší okno pro kompaktování, než má ukázka DeepSeeku

**Co to řeší**: Velmi velké okno znamená, že každý pozdní tah posílá stovky tisíc tokenů, ať už z cache, nebo ne.

**Stručně**: Ukázka nechá kontext narůst až na 786432 tokenů, než se zkompaktuje.

**Proč to funguje**: CLAUDE_CODE_AUTO_COMPACT_WINDOW určuje okno, vůči kterému Claude Code kompaktuje. Modely DeepSeeku nabízejí kontext 1M a ukázka používá 786432.

**Postup**

1. Zvol okno podle běžného úkolu, například 200000.
2. Mezi nesouvisejícími úkoly použij /clear.
3. Zvětši ho jen tehdy, když úkol opravdu potřebuje celý repozitář.

```text
export CLAUDE_CODE_AUTO_COMPACT_WINDOW=200000
```

**Co tě to stojí**: Dřívější kompaktování může ztratit detaily a navíc zruší nacachovaný začátek.

**Jak ověřit, že to funguje**: V dlouhé session spusť /context a ověř, že kompaktování začne dřív.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), úroveň A, ověřeno 2026-12-28
