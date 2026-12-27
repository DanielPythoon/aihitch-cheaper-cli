---
id: agy-routing-models-by-tier
tool: agy-cli
category: model-routing
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Směruj úkoly podle modelového tieru a jednorázového /model"
---
# Směruj úkoly podle modelového tieru a jednorázového /model

**Co to řeší**: Když pouštíš každé vyhledávání, commit message nebo shrnutí souboru na těžkém špičkovém modelu, zbytečně spaluješ pětihodinovou nebo týdenní kvótu.

**Stručně**: Přes agy models zkontroluj dostupné modely a pro jednorázový dotaz použij /model <model> <prompt> bez přepnutí výchozího modelu.

**Proč to funguje**: Antigravity CLI podporuje --model při spuštění a /model <model> <prompt> uvnitř session pro směrování jediného tahu.

**Postup**

1. Povolené modely si zobraz přes agy models.
2. Rutinní sessions začínej na lehčím modelu, například Gemini Helium nebo Gemini Hydrogen, a výš přecházej jen na složitou diagnostiku.
3. Na jednu těžkou otázku k architektuře použij /model <stronger-model> <prompt>, aniž bys měnil celou session.

```text
agy models
# Inside session:
/model <lighter-model-from-agy-models> "Summarize changed files in src/"
```

**Co tě to stojí**: Lehčí modely mohou přehlédnout nenápadné chyby napříč soubory. Identifikátory modelů závisí na tarifu tvého účtu Google nebo na providerovi BYOK.

**Jak ověřit, že to funguje**: Spusť /usage před rutinní prací na lehčím modelu a po ní, totéž u silnějšího, a porovnej úbytek kvóty.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: Choose a model](https://antigravity.google/docs/models), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
- [Antigravity pricing](https://antigravity.google/pricing), úroveň A, ověřeno 2026-12-27
