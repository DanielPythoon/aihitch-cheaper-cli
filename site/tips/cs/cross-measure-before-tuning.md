---
id: cross-measure-before-tuning
tool: cross-tool
category: measurement
evidence: VERIFIED
applies_from: "Cross-tool 2026-11-29"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: new
title_cs: "Nejdřív měř, pak ladi"
---
# Nejdřív měř, pak ladi

**Co to řeší**: Nastavení se mění od oka a nikdo neví, jestli klesla cena, nebo kvalita.

**Stručně**: Použij /context v Claude Code a Vibe, codex debug prompt-input v Codexu a porovnávej hotové úkoly, ne jednotlivé tahy.

**Proč to funguje**: Každý nástroj ukazuje, co plní prompt; exporty z běhů přidávají počty tokenů, ale codex exec --json cenu neuvádí.

**Postup**

1. Zaznamenej výchozí stav.
2. Změň jednu věc.
3. Spusť každou variantu aspoň třikrát a kontroluj výsledek, nejen číslo.

```text
Claude Code: /context
Codex: codex debug prompt-input hi | wc -c
Vibe: vibe -p 'task' --output-dir out
```

**Co tě to stojí**: Kromě času na ověření jsme žádný podstatný kompromis nenašli.

**Jak ověřit, že to funguje**: Čísla si ulož vedle změny konfigurace, která je vytvořila.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Codex source: debug prompt-input (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/main.rs), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), úroveň A, ověřeno 2026-12-27
