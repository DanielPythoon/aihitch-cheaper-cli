---
id: codex-reasoning-rollout-budget
tool: codex-cli
category: reasoning-budget
evidence: REPORTED
applies_from: "Codex CLI 0.166.0 (under development)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Sleduj experimentální rollout budget"
---
# Sleduj experimentální rollout budget

**Co to řeší**: Pro interaktivní sessions Codexu dnes neexistuje jednoduchý strop tokenů na běh.

**Stručně**: features.rollout_budget umí omezit vážené tokeny na běh s připomínkami, ve verzi 0.166.0 je ale ve vývoji a vypnutý.

**Proč to funguje**: Zdrojový kód definuje limit_tokens, reminder_at_remaining_tokens, enforce_limit (výchozí true) a váhy tokenů; spotřeba jsou výstupní tokeny plus vstup mimo cache, vážené. codex features list ukazuje rollout_budget jako funkci ve vývoji s hodnotou false.

**Postup**

1. V produkci se na něj zatím nespoléhej.
2. Po každé aktualizaci zkontroluj codex features list.
3. Až bude stabilní, nastav limit podle naměřené spotřeby.

```text
codex features list | grep rollout_budget
# when available:
# [features.rollout_budget]
# enabled = true
# limit_tokens = 300000
# reminder_at_remaining_tokens = [50000]
```

**Co tě to stojí**: Experimentální: klíče i chování se mohou bez upozornění změnit nebo zmizet.

**Jak ověřit, že to funguje**: Po aktualizaci nejdřív potvrď, že je funkce stabilní, než ji zapneš, a pak zkontroluj, že se před zastavením spouštějí připomínky.

**Doklad úspory**: nevyčíslená; Mechanismus je ve zdrojovém kódu; funkce je vypnutá a její chování při zastavení nebylo spuštěno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex source: rollout_budget.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/rollout_budget.rs), úroveň A, ověřeno 2026-12-27
- [Codex source: core config resolution (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/config/mod.rs), úroveň A, ověřeno 2026-12-27
