---
id: codex-instructions-skill-catalog-budget
tool: codex-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Zastropuj katalog skillů"
---
# Zastropuj katalog skillů

**Co to řeší**: Spousta nainstalovaných skills dává své popisy do každého požadavku.

**Stručně**: [skills] max_context_tokens omezí seznam dostupných skillů. Výchozí je 2 % kontextového okna.

**Proč to funguje**: Katalog se ořízne na tokenový strop; nastavená hodnota je sama omezená na 10 000.

**Postup**

1. Nastav malý strop.
2. Měř přes codex debug prompt-input.
3. Odinstaluj skills, které nikdy nepoužíváš.

```text
[skills]
max_context_tokens = 1000
```

**Co tě to stojí**: Ořezané popisy způsobí, že Codex vybírá skills méně spolehlivě.

**Jak ověřit, že to funguje**: Porovnej codex debug prompt-input | wc -c před změnou a po ní.

**Doklad úspory**: nevyčíslená; Na 0.174.0 s 12 testovacími skills zmenšil strop 100 tokenů vykreslený vstup zhruba o 6 000 bajtů.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
