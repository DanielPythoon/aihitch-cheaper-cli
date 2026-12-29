---
id: deepseek-routing-model-mapping
tool: deepseek
category: model-routing
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Hlídej mapování opus na Pro na Anthropic endpointu DeepSeeku"
---
# Hlídej mapování opus na Pro na Anthropic endpointu DeepSeeku

**Co to řeší**: Subagent nebo nastavení, které pořád jmenuje model Opus, tiše přesune práci na dražší model.

**Stručně**: Požadavky na modely claude-opus běží na deepseek-v4-pro a účtují se cenou Pro.

**Proč to funguje**: Endpoint mapuje claude-opus* na deepseek-v4-pro a claude-haiku nebo claude-sonnet na deepseek-flash. K 28. prosinci 2026 byla uvedená cena mimo špičku za milion výstupních tokenů 0,6 USD u Flash a 1,98 USD u Pro.

**Postup**

1. ANTHROPIC_DEFAULT_OPUS_MODEL nastav na deepseek-flash[1m], jak ukazuje DeepSeek.
2. V definicích agentů vyhledej model: opus.
3. deepseek-v4-pro vol vědomě na těžké problémy.

```text
grep -rn "model: *opus" .claude ~/.claude/agents
```

**Co tě to stojí**: Flash může u těžkých úkolů potřebovat víc pokusů než Pro. Ceny se mohou změnit.

**Jak ověřit, že to funguje**: Přehled spotřeby DeepSeeku ukazuje jen modely, které čekáš.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [DeepSeek API docs: Anthropic API](https://api-docs.deepseek.com/guides/anthropic_api), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), úroveň A, ověřeno 2026-12-28
