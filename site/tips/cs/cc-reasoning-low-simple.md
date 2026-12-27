---
id: cc-reasoning-low-simple
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.260 and later for the cache exception"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Na deterministickou práci nastav nízký effort"
---
# Na deterministickou práci nastav nízký effort

**Co to řeší**: Tokeny na přemýšlení se účtují jako výstupní, takže přehnaný effort má přímou cenu.

**Stručně**: Formátování, lookup a úzké editace obvykle nepotřebují maximální reasoning budget.

**Proč to funguje**: Claude Code má pro session přepínač effortu; při nižším nastavení model spotřebuje méně vnitřního uvažování.

**Postup**

1. Před spuštěním úlohu zařaď.
2. Na mechanickou práci použij low a zvyšuj ho, jen když to vyžadují doklady o kvalitě.
3. Effort voli raději na začátku; u modelů mimo seznam v cc-cache-stable-prefix ho v jedné session citlivé na cache nepřepínej opakovaně.

```text
claude --model sonnet --effort low
```

**Co tě to stojí**: Nízký effort může snížit spolehlivost u vícekrokového ladění. U většiny modelů rozbije změna effortu uprostřed session další zásah do cache promptů; s API klíčem nebo předplatným Claude se to neděje u Fable 5.1 a novějších, Opus 5.5 a novějších, Sonnet 5.5 a novějších a u Haiku 5.5 (na Bedrocku, v Google Cloudu nebo přes Claude apps gateway to vyžaduje 2.1.347 nebo novější).

**Jak ověřit, že to funguje**: Zkontroluj počty tokenů na přemýšlení a při obou úrovních effortu spusť stejné kontroly správnosti.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), úroveň A, ověřeno 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
