---
id: codex-reasoning-exec-effort-flag
tool: codex-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Místo -c použij nové přepínače exec"
---
# Místo -c použij nové přepínače exec

**Co to řeší**: Skripty, které používají -c, od 0.175 vypisují varování o zastarání a později mohou přestat fungovat.

**Stručně**: Codex 0.180 přidal do codex exec a review přepínač --effort, pro lokální běhy i --verbosity a --reasoning-summary.

**Proč to funguje**: -c/--config je zastaralé a omezené na starší klíče; nahrazují ho vyhrazené přepínače a config.toml.

**Postup**

1. Aktualizuj na 0.180 nebo novější.
2. -c model_reasoning_effort nahraď za --effort.

```text
codex exec --effort low --verbosity low 'check package scripts'
```

**Co tě to stojí**: Kromě času na ověření jsme žádný podstatný kompromis nenašli.

**Jak ověřit, že to funguje**: codex exec --help vypisuje --effort.

**Doklad úspory**: nevyčíslená; Převzato z release notes a zdrojového kódu; tady nespuštěno (lokálně je 0.174.0, která tyto přepínače nemá).

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex CLI 0.180.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.180.0), úroveň A, ověřeno 2026-12-27
- [Codex CLI 0.175.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.175.0), úroveň A, ověřeno 2026-12-27
