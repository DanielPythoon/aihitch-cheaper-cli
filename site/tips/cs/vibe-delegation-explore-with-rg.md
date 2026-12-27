---
id: vibe-delegation-explore-with-rg
tool: mistral-vibe
category: delegation
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: medium
origin: new
title_cs: "Vestavěný explore nahraď vlastním s rg"
---
# Vestavěný explore nahraď vlastním s rg

**Co to řeší**: Hledání jednoho symbolu načte do kontextu mnoho celých souborů.

**Stručně**: Vestavěný subagent explore nemá shell, text hledá čtením souborů. Vlastní explore.toml může hledat přes rg.

**Proč to funguje**: Soubor subagenta pojmenovaný explore.toml nahradí vestavěného. Jeho enabled_tools jen zužují nástroje session a volání shellu se dál řídí tvými pravidly schvalování.

**Postup**

1. Vytvoř soubor v ~/.vibe/agents nebo v .vibe/agents důvěryhodného projektu.
2. Povol jen bash a read_file.
3. Zajisti, aby rg v headless bězích běžel bez schvalování, nebo ho přidej na seznam povolených příkazů shellu.

```text
# ~/.vibe/agents/explore.toml
agent_type = "subagent"
description = "Read-only repository search with rg. Returns paths and line numbers."
enabled_tools = ["bash", "read_file"]
instructions = "Search with rg first, then read only the matching ranges. Never edit."
```

**Co tě to stojí**: Shell je širší oprávnění než čtení souborů. "Never edit" v instrukcích je jen prosba, ne vynucené omezení.

**Jak ověřit, že to funguje**: Zeptej se na symbol a v zobrazení subagenta zkontroluj, že volá rg, místo aby četl soubor po souboru.

**Doklad úspory**: nevyčíslená; Soubor se ve 3.2.9 načte a vestavěná sada nástrojů byla dohledána ve zdrojovém kódu; úspory měřeny nebyly.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: built-in agents (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/agents/models.py), úroveň A, ověřeno 2026-12-27
