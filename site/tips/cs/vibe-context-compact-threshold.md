---
id: vibe-context-compact-threshold
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "auto_compact_threshold nastav u modelu"
---
# auto_compact_threshold nastav u modelu

**Co to řeší**: Historie naroste na stovky tisíc tokenů a každý tah ji čte znovu.

**Stručně**: Práh u modelu má přednost před globálním. Vestavěný Mistral Large 4 má vlastní (400 000), takže samotný globální klíč ho nezmění.

**Proč to funguje**: auto_compact_threshold na nejvyšší úrovni je záložní hodnota pro modely bez vlastní; položky z katalogu si mohou nést svou. 0 se odmítá: kompakci nelze vypnout.

**Postup**

1. Práh přidej do položky [[models]], kterou skutečně používáš.
2. Začni kolem 150 000 a sleduj, jestli kompakce neztrácí potřebné detaily.

```text
[[models]]
alias = "mistral-large-4-0"
auto_compact_threshold = 150000
```

**Co tě to stojí**: Dřívější kompakce může zahodit detaily a způsobit opakované čtení.

**Jak ověřit, že to funguje**: Zkontroluj /context a potvrď, že kompakce začíná blízko nové hodnoty.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: model_catalog.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/layers/model_catalog.py), úroveň A, ověřeno 2026-12-27
