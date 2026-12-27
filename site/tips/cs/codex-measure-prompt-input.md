---
id: codex-measure-prompt-input
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0 (tested locally)"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Změř prompt bez volání modelu"
---
# Změř prompt bez volání modelu

**Co to řeší**: Ladíš pokyny a skills, aniž víš, co přidávají do každého požadavku.

**Stručně**: codex debug prompt-input vypíše vstup, který uvidí model, takže změnu konfigurace změříš zdarma.

**Proč to funguje**: Příkaz vykreslí seznam vstupů lokálně. Jeho velikost se mění s AGENTS.md, skills a nastavením agentů.

**Postup**

1. Před změnou si ulož velikost výstupu.
2. Změň jednu věc a porovnej.
3. V seznamu jsou definice nástrojů i pokyny.

```text
codex debug prompt-input hi | wc -c
```

**Co tě to stojí**: Kromě času na ověření jsme žádný podstatný kompromis nenašli.

**Jak ověřit, že to funguje**: Dočasně přesuň AGENTS.md jinam a potvrď, že číslo klesne.

**Doklad úspory**: nevyčíslená; Na 0.174.0 s prázdným CODEX_HOME zvýšil AGENTS.md o 400 řádcích výstup z 68 190 na 99 593 bajtů. Jde o bajty, ne o tokeny ani cenu.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex source: debug prompt-input (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/main.rs), úroveň A, ověřeno 2026-12-27
