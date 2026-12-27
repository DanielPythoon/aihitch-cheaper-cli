---
id: cc-routing-explore-haiku
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: ">=2.1.198; benchmarked on 2.1.237"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Připni read-only Explore na Haiku"
---
# Připni read-only Explore na Haiku

**Co to řeší**: Hledání v repozitáři může běžet na drahém nadřazeném modelu, i když výsledkem je jen umístění souboru.

**Stručně**: Explore dnes dědí model session; projektový agent vrátí rutinní hledání na Haiku.

**Proč to funguje**: Projektový agent pojmenovaný Explore s model: haiku přebije vestavěný zděděný model.

**Postup**

1. Vytvoř .claude/agents/explore.md.
2. Omez ho na Read, Grep a Glob.
3. Používej ho jen na málo rizikové hledání a nejednoznačná hledání zopakuj na nadřazeném modelu.

```text
---
name: Explore
description: Fast read-only repository search
tools: Read, Grep, Glob
model: haiku
effort: low
---
Locate relevant files and return evidence with paths and line numbers. Do not edit.
```

**Co tě to stojí**: Haiku může přehlédnout kód plný abstrakcí nebo neobvykle pojmenovaný. Když je nadřazený model Haiku, je dědění levné už samo o sobě. Haiku 5.5 stojí za token víc, když prompt přesáhne 100K tokenů, takže velmi dlouhé kontexty Explore nejsou tak levné, jak naznačuje benchmark.

**Jak ověřit, že to funguje**: Pusť přes Explore jedno pevně dané hledání a zkontroluj modelUsage v claude -p --output-format json.

**Doklad úspory**: změřená benchmarkem; Tři běhy na variantu, nadřazený model Sonnet, testovací projekt o 27 souborech, všechny odpovědi správně; medián nižší o 11,3 %, velký rozptyl mezi běhy.

**Kontrola kvality**: úplná

**Zdroje**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
- [Explore model inheritance documentation issue](https://github.com/anthropics/claude-code/issues/72940), úroveň B, ověřeno 2026-12-27
