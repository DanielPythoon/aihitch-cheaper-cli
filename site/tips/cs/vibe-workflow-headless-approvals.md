---
id: vibe-workflow-headless-approvals
tool: mistral-vibe
category: workflow
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Před headless během povol potřebné příkazy"
---
# Před headless během povol potřebné příkazy

**Co to řeší**: Agent zkouší varianty zamítnutého příkazu, dokud nevyčerpá limit tahů.

**Stručně**: Bez --auto-approve se volání, které by se ptalo, zamítne a tah je zbytečný. Potřebné příkazy dej na allowlist.

**Proč to funguje**: Výchozí pravidla automaticky schvalují úpravy a u ostatních nástrojů se ptají; v headless režimu dotaz znamená zamítnutí.

**Postup**

1. Testovací a build příkazy přidej na seznam povolených příkazů shellu v config.toml; seznam v souboru vlastního agenta se ignoruje.
2. Dej tomu přednost před --auto-approve.
3. Zamítnutá volání si přečti v deníku session.

```text
# ~/.vibe/config.toml
[tools.bash]
allowlist_extra = ["npm test", "npm run build", "rg"]
```

**Co tě to stojí**: Široký seznam povolených příkazů spouští příkazy bez kontroly.

**Jak ověřit, že to funguje**: Spusť úlohu jednou a potvrď, že žádné volání nebylo zamítnuto.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: built-in agents (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/agents/models.py), úroveň A, ověřeno 2026-12-27
