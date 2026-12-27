---
id: codex-workflow-oss-local
tool: codex-cli
category: model-routing
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Mechanickou práci převeď na lokální modely přes --oss"
---
# Mechanickou práci převeď na lokální modely přes --oss

**Co to řeší**: Placené kredity ChatGPT nebo rozpočet API utracené za opakované mechanické úpravy pak chybí na těžkou architekturu.

**Stručně**: Offline formátování, šablony nebo citlivý refaktoring pusť přes Ollama či LM Studio s nulovou spotřebou API a kreditů.

**Proč to funguje**: codex --oss --local-provider ollama (nebo lmstudio) přepne backend na lokální server s modelem s otevřenými vahami.

**Postup**

1. Měj v Ollama nebo LM Studiu spuštěný silný lokální model na programování.
2. --oss používej na ohraničený refaktoring, opravy lintu nebo práci offline.
3. Když se vícesouborové uvažování zasekne, vrať se ke špičkovým cloudovým modelům.

```text
codex --oss --local-provider ollama -s workspace-write 'Add JSDoc to exported helpers'
```

**Co tě to stojí**: Lokální modely mají na složitých repozitářích menší kontext nebo méně přesné volání nástrojů. Vyžaduje lokální RAM/VRAM a baterii nebo výpočetní výkon.

**Jak ověřit, že to funguje**: Ověř, že /status během lokálního běhu neukazuje spotřebované žádné kredity cloudového tarifu.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli), úroveň A, ověřeno 2026-12-27
- [Codex advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), úroveň A, ověřeno 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
