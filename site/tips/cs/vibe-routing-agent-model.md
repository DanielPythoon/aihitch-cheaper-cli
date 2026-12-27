---
id: vibe-routing-agent-model
tool: mistral-vibe
category: model-routing
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.5+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Levnější model a úroveň připni v souboru agenta"
---
# Levnější model a úroveň připni v souboru agenta

**Co to řeší**: Delegovaná vyhledávání běží na stejně drahém modelu jako hlavní úloha.

**Stručně**: Soubor agenta umí nastavit active_model i thinking, takže rutina a subagenti nedědí model session.

**Proč to funguje**: Vlastní subagent běží na modelu session, pokud jeho soubor nenastaví active_model na alias z [[models]]. thinking vyžaduje vedle sebe active_model. Soubory agentů to umí nastavit od 3.2.5.

**Postup**

1. Levnější model definuj v [[models]].
2. V souboru agenta nastav active_model a thinking.
3. Na těžkou práci si nech agenta bez omezení.

```text
# ~/.vibe/agents/locator.toml
agent_type = "subagent"
description = "Finds files and symbols. Returns paths and line numbers only."
active_model = "<cheaper-model-alias>"
thinking = "low"
enabled_tools = ["bash", "read_file"]
```

**Co tě to stojí**: Slabší model může přehlédnout neobvykle pojmenovaný kód. Neznámý alias způsobí odmítnutí celého souboru agenta.

**Jak ověřit, že to funguje**: Spusť delegované vyhledávání s --output-dir a v export.json zkontroluj model a cenu v řádku subagenta.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
