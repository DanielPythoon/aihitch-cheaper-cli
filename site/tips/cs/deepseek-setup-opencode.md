---
id: deepseek-setup-opencode
tool: deepseek
category: configuration
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Připoj OpenCode k DeepSeeku přes /connect"
---
# Připoj OpenCode k DeepSeeku přes /connect

**Co to řeší**: Ručně psaná konfigurace providera se snadno splete a může mířit na vyřazený název modelu.

**Stručně**: OpenCode má providera DeepSeek vestavěného, proměnné prostředí nejsou potřeba.

**Proč to funguje**: DeepSeek dokumentuje spustit v OpenCode /connect, vybrat deepseek a zadat klíč; doporučuje OpenCode 1.18.30 nebo novější. Starší název deepseek-v4-flash se stále přijímá a obsluhuje ho aktuální model Flash.

**Postup**

1. Aktualizuj OpenCode.
2. Spusť opencode, napiš /connect a zvol deepseek.
3. Na rutinní práci vyber model Flash.

```text
opencode
# inside: /connect
```

**Co tě to stojí**: Názvy modelů ve výběru cizích nástrojů se mohou opožďovat za názvy v API.

**Jak ověřit, že to funguje**: Výběr modelu ukazuje DeepSeek a požadavek je vidět v přehledu spotřeby.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [DeepSeek API docs: Integrate with OpenCode](https://api-docs.deepseek.com/quick_start/agent_integrations/opencode), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), úroveň A, ověřeno 2026-12-28
