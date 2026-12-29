---
id: agy-users-high-tier-long-turns
tool: agy-cli
category: model-routing
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Nejvyšší tier nech na krátké a těžké tahy"
---
# Nejvyšší tier nech na krátké a těžké tahy

**Co to řeší**: Dlouhý autonomní tah na nejsilnějším tieru může stát několikanásobně víc kvóty, než čekáš.

**Stručně**: Od uživatelů: podle příspěvku na fóru ztrácí nejsilnější model cache během dlouhých tahů.

**Proč to funguje**: Stejný příspěvek naměřil u gemini-4-carbon-high průměrný zásah do cache 87,6 % s propadem na 34,8 % v dlouhém běhu, proti 96,6 % u neon-medium a 99,5 % u hydrogen-high, a cenu toho běhu odhadl na 5,5násobek. Google to mezitím mohl opravit.

**Postup**

1. Plánuj na silném modelu a implementuj na lehčím.
2. Dlouhou práci rozděl na kratší tahy.
3. Po prvním dlouhém běhu zkontroluj /usage, než ho zopakuješ.

```text
agy models
/usage
```

**Co tě to stojí**: Lehčí model může znamenat opravy.

**Jak ověřit, že to funguje**: Stejný úkol spusť na dvou tierech a porovnej úbytek kvóty v /usage.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Google AI Developers Forum: cache telemetry report](https://discuss.ai.google.dev/t/telemetry-bug-report-why-antigravity-weekly-quotas-burn-so-fast-gemini-4-carbon-high-mid-turn-cache-collapse-5-5x-cost-5-min-implicit-cache-cliff/202768), úroveň B, ověřeno 2026-12-28
