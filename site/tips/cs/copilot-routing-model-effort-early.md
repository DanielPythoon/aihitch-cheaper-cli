---
id: copilot-routing-model-effort-early
tool: copilot-cli
category: model-routing
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Model a effort vyber ještě před začátkem práce"
---
# Model a effort vyber ještě před začátkem práce

**Co to řeší**: Nejdražší model s vysokým effortem na rutinu a pak přepnutí v půlce, po kterém se znovu platí celý prefix.

**Stručně**: Změna modelu, effortu, velikosti kontextu nebo nástrojů uprostřed session zahodí cache.

**Proč to funguje**: GitHub dokumentuje, že jiný model cache nevyužije a že změna effortu, velikosti kontextu nebo zapnutých nástrojů a MCP serverů ji zneplatní. Changelog u některých novějších modelů uvádí pro effort výjimky.

**Postup**

1. Vyber při startu přes --model a --effort.
2. Dlouhý kontext zapínej, jen když ho úkol potřebuje.
3. Modely přepínej mezi úkoly, ne uvnitř jednoho.

```text
copilot --effort=low
# inside: /model
```

**Co tě to stojí**: Levnější model nebo nižší effort může potřebovat druhý pokus.

**Jak ověřit, že to funguje**: Stavový řádek ukazuje model; /usage vypisuje tokeny po modelech.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Optimizing your AI usage in GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage), úroveň A, ověřeno 2026-12-28
- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
