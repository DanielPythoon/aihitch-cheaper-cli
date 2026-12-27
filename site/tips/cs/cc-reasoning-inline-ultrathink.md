---
id: cc-reasoning-inline-ultrathink
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Jednorázovou složitost řeš přes ultrathink místo přepínání effortu"
---
# Jednorázovou složitost řeš přes ultrathink místo přepínání effortu

**Co to řeší**: Zvýšení effortu pro celou session plýtvá výstupem na uvažování v každém rutinním tahu.

**Stručně**: Drž nižší základní effort a hluboké uvažování vyvolej jen v jednom náročném kroku.

**Proč to funguje**: Slovo ultrathink si v daném tahu vyžádá hlubší uvažování a effort session nemění. Napsané v promptu na Opus 5.5+, Sonnet 5.5+, Haiku 5.5 nebo Fable 5.1+ (terminál 2.1.311+) navíc zvedne daný tah na xhigh, pokud už úroveň není vyšší nebo to neblokuje strop; jinde jen přidá instrukci.

**Postup**

1. Rutinní sessions začínej na effortu low nebo medium.
2. ultrathink napiš jen do konkrétního promptu o architektuře nebo hledání příčiny.
3. Zdrženlivost si ověřuj v /usage nebo na počtech výstupních tokenů.

```text
ultrathink: trace why the webhook signature check fails only under retries.
```

**Co tě to stojí**: Když používáš ultrathink ze zvyku, úspora zmizí.

**Jak ověřit, že to funguje**: Porovnej tokeny na uvažování a výstup u běžných tahů a u tahu se zvýšeným effortem.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), úroveň A, ověřeno 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
