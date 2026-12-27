---
id: vibe-routing-model-one-run
tool: mistral-vibe
category: model-routing
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Model přepni jen na jeden běh"
---
# Model přepni jen na jeden běh

**Co to řeší**: Jednorázové přepnutí na silnější model se potichu stane výchozím pro veškerou další práci.

**Stručně**: --model ALIAS platí na jeden běh. Ve výběru /model klávesa s nechá volbu jen pro session, Enter ji uloží.

**Proč to funguje**: Přepsání z příkazové řádky se nikdy neukládá; nabídka modelů umožňuje jak uloženou volbu, tak volbu jen pro session.

**Postup**

1. Jednorázové běhy spouštěj s --model.
2. V /model stiskni s, ne Enter.
3. Když náklady nečekaně rostou, zkontroluj active_model v config.toml.

```text
vibe --model mistral-large-4-0
# in the /model picker: s = this session only
```

**Co tě to stojí**: Kromě času na ověření jsme žádný podstatný kompromis nenašli.

**Jak ověřit, že to funguje**: Ukonči vibe, spusť ho znovu a potvrď, že /model pořád ukazuje předchozí výchozí model.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), úroveň A, ověřeno 2026-12-27
