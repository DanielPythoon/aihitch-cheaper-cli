---
id: vibe-context-compaction-model
tool: mistral-vibe
category: model-routing
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Souhrny nech psát levnějším modelem"
---
# Souhrny nech psát levnějším modelem

**Co to řeší**: Kompakce dlouhé historie běží na nejsilnějším modelu, i když ho shrnutí potřebuje jen zřídka.

**Stručně**: compaction_model nechá psát souhrn historie jiný model stejného poskytovatele.

**Proč to funguje**: Model pro kompakci musí používat stejného providera jako aktivní model, jinak Vibe vypíše varování a použije aktivní model.

**Postup**

1. Zvol menší model, který uvádí tvůj katalog nebo konfigurace.
2. Doplň mu ceny, aby ho limity započítaly.
3. Zkontroluj, že první tah po kompakci nečte všechno znovu.

```text
[compaction_model]
name = "<smaller-model-id>"
provider = "mistral"
alias = "compaction"
```

**Co tě to stojí**: Slabé shrnutí způsobí opakované čtení a dvojí práci.

**Jak ověřit, že to funguje**: Spusť /compact a zkontroluj, že žádné varování neříká, že se místo toho použil aktivní model.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), úroveň A, ověřeno 2026-12-27
