---
id: copilot-context-clear-compact
tool: copilot-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Mezi úkoly /clear, uvnitř úkolu /compact"
---
# Mezi úkoly /clear, uvnitř úkolu /compact

**Co to řeší**: Včerejší úkol se pořád posílá s dnešními požadavky.

**Stručně**: Dlouhé vlákno posílá celou historii s každým požadavkem; /ask drží odbočky mimo ni.

**Proč to funguje**: /clear začne nanovo. /compact přijímá instrukce, na co se zaměřit, a sám se spouští zhruba při 80 % okna. /ask (alias /btw) odpoví, aniž by se to přidalo do historie.

**Postup**

1. Při změně tématu spusť /clear.
2. Po dokončené fázi spusť /compact se zaměřením.
3. Na odbočku použij /ask.

```text
/compact focus on the auth module and failing tests
/clear
/ask what does this error code mean?
```

**Co tě to stojí**: Kompakci nejde vrátit, sama je voláním modelu a nezaručuje využití cache. /ask neumí používat nástroje.

**Jak ověřit, že to funguje**: Porovnej /context před a po.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
- [Context management in Copilot CLI](https://docs.github.com/en/copilot/concepts/prompting-and-context/context-management), úroveň A, ověřeno 2026-12-28
- [Optimizing your AI usage in GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage), úroveň A, ověřeno 2026-12-28
