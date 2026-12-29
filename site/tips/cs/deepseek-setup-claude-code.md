---
id: deepseek-setup-claude-code
tool: deepseek
category: configuration
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Spusť Claude Code nad DeepSeek API jen v jednom shellu"
---
# Spusť Claude Code nad DeepSeek API jen v jednom shellu

**Co to řeší**: Vlastní terminálové CLI pro kód jsme u DeepSeeku nenašli a trvalý export v profilu shellu tiše přesměruje i každou další session Claude Code.

**Stručně**: DeepSeek dokumentuje proměnné prostředí, které Claude Code nasměrují na jeho Anthropic kompatibilní endpoint.

**Proč to funguje**: ANTHROPIC_BASE_URL a ANTHROPIC_AUTH_TOKEN posílají požadavky do DeepSeeku a modelové proměnné určují, co poběží. Tvoje prompty a kód pak jdou k DeepSeeku a platí se tam za tokeny.

**Postup**

1. Klíč drž v DEEPSEEK_API_KEY mimo repozitář.
2. Proměnné exportuj v samostatném terminálu, ne v profilu.
3. Zavřením terminálu se vrátíš k běžnému nastavení.

```text
export ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic
export ANTHROPIC_AUTH_TOKEN="$DEEPSEEK_API_KEY"
export ANTHROPIC_MODEL="deepseek-flash[1m]"
export ANTHROPIC_DEFAULT_OPUS_MODEL="deepseek-flash[1m]"
export ANTHROPIC_DEFAULT_SONNET_MODEL="deepseek-flash[1m]"
export ANTHROPIC_DEFAULT_HAIKU_MODEL=deepseek-flash
export CLAUDE_CODE_SUBAGENT_MODEL=deepseek-flash
claude
```

**Co tě to stojí**: Kód odchází k jinému poskytovateli s vlastními podmínkami; před prací s daty klientů si je ověř.

**Jak ověřit, že to funguje**: V Claude Code spusť /status a zkontroluj base URL; požadavky by měly být vidět v přehledu spotřeby DeepSeeku.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), úroveň A, ověřeno 2026-12-28
