---
id: deepseek-reasoning-effort
tool: deepseek
category: reasoning-budget
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž effort max z ukázkového nastavení DeepSeeku"
---
# Sniž effort max z ukázkového nastavení DeepSeeku

**Co to řeší**: Kdo ukázku jen zkopíruje, nechá každý rutinní požadavek přemýšlet co nejhlouběji.

**Stručně**: Ukázka DeepSeeku nastavuje CLAUDE_CODE_EFFORT_LEVEL=max, výchozí hodnota API je high.

**Proč to funguje**: Uvažování je ve výchozím stavu zapnuté s effortem high. Úrovně jsou low, high a max; na Anthropic endpointu platí jen output_config.effort a budget_tokens se ignoruje. Tokeny uvažování jsou výstupní tokeny.

**Postup**

1. Rutinní práci začni na low nebo high.
2. max použij jen na těžkou diagnostiku.
3. Mapování effortu si ověř v návodu k režimu uvažování.

```text
export CLAUDE_CODE_EFFORT_LEVEL=low
```

**Co tě to stojí**: Nízký effort může přehlédnout jemné chyby a stát další pokus.

**Jak ověřit, že to funguje**: Na stejném úkolu porovnej v přehledu spotřeby výstupní tokeny u low a max.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Thinking mode](https://api-docs.deepseek.com/guides/thinking_mode), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Anthropic API](https://api-docs.deepseek.com/guides/anthropic_api), úroveň A, ověřeno 2026-12-28
