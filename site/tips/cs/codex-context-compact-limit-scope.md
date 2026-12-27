---
id: codex-context-compact-limit-scope
tool: codex-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: medium
origin: new
title_cs: "Do limitu počítej jen růst nad stálý prefix"
---
# Do limitu počítej jen růst nad stálý prefix

**Co to řeší**: Velký pevný prefix vyčerpá nízký limit a způsobí opakovanou kompakci.

**Stručně**: model_auto_compact_token_limit_scope = body_after_prefix uplatní limit jen na to, co přibylo po přeneseném prefixu.

**Proč to funguje**: total počítá celý kontext; body_after_prefix počítá vygenerovaný výstup a pozdější nárůst v aktuálním okně.

**Postup**

1. Rozsah nastav spolu se změřeným tokenovým limitem.
2. Sleduj, jak často kompakce probíhá.

```text
model_auto_compact_token_limit = 120000
model_auto_compact_token_limit_scope = "body_after_prefix"
```

**Co tě to stojí**: Celý kontext může narůst víc, než číslo napovídá.

**Jak ověřit, že to funguje**: V dlouhé session spočítej události kompakce před změnou a po ní.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), úroveň A, ověřeno 2026-12-27
