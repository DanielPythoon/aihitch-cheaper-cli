---
id: vibe-config-retired-compaction-prompt
tool: mistral-vibe
category: configuration
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Smaž compaction_prompt_id, nic nedělá"
---
# Smaž compaction_prompt_id, nic nedělá

**Co to řeší**: Myslíš si, že se shrnutí řídí tvými pokyny, a přitom se používá vestavěný prompt.

**Stručně**: Nastavení je zrušené, vlastní prompt pro souhrn už neplatí.

**Proč to funguje**: Klíč se kvůli starším konfiguracím pořád přijímá, nemá žádný účinek a hlásí se jako nepoužívaný.

**Postup**

1. Klíč smaž.
2. Co musí přežít, dej do AGENTS.md nebo do souboru s předávkou.

```text
# remove this line:
# compaction_prompt_id = "my-compact"
```

**Co tě to stojí**: Kromě času na ověření jsme žádný podstatný kompromis nenašli.

**Jak ověřit, že to funguje**: VIBE_STRICT_CONFIG=1 klíč jmenuje, dokud v konfiguraci je.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
