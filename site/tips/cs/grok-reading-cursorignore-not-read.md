---
id: grok-reading-cursorignore-not-read
tool: grok-cli
category: reading-strategy
evidence: REPORTED
applies_from: "Grok Build 2.0.25 (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Přecházíš z Cursor CLI: .cursorignore se v terminálu nečte"
---
# Přecházíš z Cursor CLI: .cursorignore se v terminálu nečte

**Co to řeší**: Soubory, o kterých si myslíš, že jsou skryté, jde prohledat a přečíst.

**Stručně**: Cursor CLI je dnes součástí Grok Buildu a jeho terminálové rozhraní nečte .cursorignore ani .cursorindexingignore.

**Proč to funguje**: Dokumentace oba soubory řadí k funkcím Agents Window. V terminálu respect_gitignore (výchozí false) zařídí, že hledání a čtení vynechá gitignorované soubory, a profil sandboxu umí cesty zakázat.

**Postup**

1. Nastav respect_gitignore na true.
2. Tajemství dej do zákazů sandboxu.
3. Ověř hledáním řetězce z ignorovaného souboru.

```text
# ~/.grok/config.toml
[tools]
respect_gitignore = true
```

**Co tě to stojí**: Agent neuvidí ignorované soubory, které by mohl potřebovat.

**Jak ověřit, že to funguje**: Agent nenajde řetězec, který je jen v gitignorovaném souboru.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build: ignore files](https://docs.grok.com/build/agents-window/reference/ignore-file), úroveň A, ověřeno 2026-12-28
- [Grok Build settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
- [Grok Build: what is new (merge of Grok CLI and agent CLI)](https://docs.grok.com/build/whats-new), úroveň A, ověřeno 2026-12-28
