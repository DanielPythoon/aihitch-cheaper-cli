---
id: cc-cache-system-prompt-snapshot
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nech zapnutý --system-prompt-snapshot pro stabilní cache"
---
# Nech zapnutý --system-prompt-snapshot pro stabilní cache

**Co to řeší**: Nové vykreslení dynamických vstupů promptu mezi spuštěními s --resume rozbije shodu prefixu.

**Stručně**: Jednorázové uložení system promptu pro konverzaci brání rozpadu cache při pokračování nebo změně příznaků.

**Proč to funguje**: --system-prompt-snapshot on (výchozí mimo --bare) používá vykreslený systémový prompt z prvního požadavku doslova až do kompakce.

**Postup**

1. V interaktivní práci i při navazování nech --system-prompt-snapshot zapnutý.
2. Vypínej ho jen během aktivního ladění šablon promptu.
3. Když opravdu chceš, aby se projevily upravené pokyny, napiš čistou předávku.

```text
claude --system-prompt-snapshot on
```

**Co tě to stojí**: Úpravy souborů s pokyny uprostřed konverzace se neprojeví, dokud nezačne nová session nebo neproběhne kompakce.

**Jak ověřit, že to funguje**: Obnov session a ověř, že cache_read_input_tokens zůstává v prvním obnoveném tahu vysoké.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), úroveň A, ověřeno 2026-12-27
