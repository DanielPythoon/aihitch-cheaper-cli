---
id: agy-users-cache-pause
tool: agy-cli
category: cache-economics
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Velkou session v agy nenechávej stát"
---
# Velkou session v agy nenechávej stát

**Co to řeší**: Návrat k velké session po pauze může znovu načíst celý kontext bez cache.

**Stručně**: Od uživatelů: podle jedněch zveřejněných měření klesne po 15 minutách pauzy zásah do cache na nulu.

**Proč to funguje**: Jeden uživatel zaznamenal 3 060 dvojic volání: při odstupu do minuty byl zásah do cache 98 %, při 3 až 5 minutách 74 %, při 5 až 8 minutách 39 % a nad 15 minut 0 %. Čísla nikdo nezávisle nepotvrdil.

**Postup**

1. Před delší pauzou zapiš stav a další krok do souboru.
2. Po pauze začni novou konverzaci z toho souboru.
3. Malou session klidně nech běžet.

```text
Write the current state, open problems and next step to HANDOFF.md.
```

**Co tě to stojí**: Nová konverzace ztratí, co není zapsané.

**Jak ověřit, že to funguje**: Porovnej /usage u prvního tahu po pauze s tahem v aktivní session.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Google AI Developers Forum: cache telemetry report](https://discuss.ai.google.dev/t/telemetry-bug-report-why-antigravity-weekly-quotas-burn-so-fast-gemini-4-carbon-high-mid-turn-cache-collapse-5-5x-cost-5-min-implicit-cache-cliff/202768), úroveň B, ověřeno 2026-12-28
