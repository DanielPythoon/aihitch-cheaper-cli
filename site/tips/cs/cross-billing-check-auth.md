---
id: cross-billing-check-auth
tool: cross-tool
category: measurement
evidence: VERIFIED
applies_from: "Cross-tool 2026-11-29"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: medium
origin: new
title_cs: "Zjisti, zda běh čerpá předplatné, nebo placené API"
---
# Zjisti, zda běh čerpá předplatné, nebo placené API

**Co to řeší**: Skripty účtují přes API, zatímco si myslíš, že je pokrývá předplatné.

**Stručně**: Exportovaný API klíč v neinteraktivních bězích přebije účet: ANTHROPIC_API_KEY, CODEX_API_KEY i MISTRAL_API_KEY.

**Proč to funguje**: claude -p použije ANTHROPIC_API_KEY vždy, když je k dispozici, codex exec dává CODEX_API_KEY přednost před uloženým přihlášením a vibe -p respektuje MISTRAL_API_KEY i po přihlášení v prohlížeči.

**Postup**

1. Zkontroluj tyto tři proměnné v shellu, který spouští skripty.
2. Použij /status v Claude Code, codex login status (jen uložené přihlášení, CODEX_API_KEY nevidí) a /whoami ve Vibe.
3. Tam, kde má jít spotřeba z tarifu, klíče zruš.

```text
env | grep -o -E '^(ANTHROPIC|CODEX|OPENAI|MISTRAL)_API_KEY'
codex login status
```

**Co tě to stojí**: Kromě času na ověření jsme žádný podstatný kompromis nenašli.

**Jak ověřit, že to funguje**: Příkaz vypíše jen názvy proměnných, nikdy samotné klíče.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
- [Codex source: auth manager.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/login/src/auth/manager.rs), úroveň A, ověřeno 2026-12-27
- [Codex source: login status (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/login.rs), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
