---
id: copilot-rules-instruction-files
tool: copilot-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zkontroluj všechny instrukční soubory, které Copilot načítá"
---
# Zkontroluj všechny instrukční soubory, které Copilot načítá

**Co to řeší**: Repozitář připravený pro víc agentů opakuje stejná pravidla v každém požadavku.

**Stručně**: Slučuje soubory Copilotu, AGENTS.md, CLAUDE.md i GEMINI.md, takže se posílají i duplicity.

**Proč to funguje**: Všechna uvedená umístění se načítají najednou a slučují, včetně .claude/rules. Pravidla omezená přes paths nebo applyTo se doručí, až když se čte nebo upravuje odpovídající soubor. Ve stránkách, které jsme četli, limit velikosti uvedený není.

**Postup**

1. Vypiš načtené soubory přes /instructions.
2. Společná pravidla drž na jednom místě a kopie smaž.
3. Pravidla pro jazyk nebo složku omez přes paths nebo applyTo.

```text
/instructions
# one run without any of them:
copilot --no-custom-instructions
```

**Co tě to stojí**: Dobré instrukce šetří zkoumání repa, takže přílišné škrtání může vyjít dráž.

**Jak ověřit, že to funguje**: Sleduj řádek Custom Instructions v /context.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
- [Best practices for GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/cli-best-practices), úroveň A, ověřeno 2026-12-28
