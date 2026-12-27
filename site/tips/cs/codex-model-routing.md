---
id: codex-model-routing
tool: codex-cli
category: model-routing
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Směruj úlohy podle výkonnostního tieru"
---
# Směruj úlohy podle výkonnostního tieru

**Co to řeší**: Jeden výchozí model přehlíží velký rozdíl v ceně a kapacitě mezi rutinními a těžkými úlohami.

**Stručně**: Pro ohraničenou práci použij menší aktuální Codex model; frontier model nech tam, kde by chyba znamenala drahé předělávání.

**Proč to funguje**: Ceník Codexu přiřazuje úrovním modelů různé sazby; v rodině GPT-6 je malý Luna, Sol, Terra a Astra jsou větší.

**Postup**

1. Vytvoř soubory profilů fast, default a deep.
2. Vyhledávání a formátování směruj na nejmenší ověřený model.
3. Na silnější model přecházej po neúspěšných akceptačních testech, ne od oka.

```text
# ~/.codex/fast.config.toml
model = "gpt-6-luna"
model_reasoning_effort = "low"
```

**Co tě to stojí**: Dostupnost a názvy modelů se mění; zkontroluj je jednou měsíčně. Neúspěšný levný pokus může úsporu smazat.

**Jak ověřit, že to funguje**: Napříč úrovněmi změř cenu nebo kredity předplatného na jednu přijatou úlohu.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
- [Codex advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), úroveň A, ověřeno 2026-12-27
- [Codex shipped model catalog (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/models-manager/models.json), úroveň A, ověřeno 2026-12-27
