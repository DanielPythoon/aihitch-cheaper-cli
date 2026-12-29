---
id: deepseek-setup-codex-review-script
tool: deepseek
category: configuration
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Setup skript DeepSeeku pro Codex si před spuštěním přečti"
---
# Setup skript DeepSeeku pro Codex si před spuštěním přečti

**Co to řeší**: Když vzdálený skript pošleš rovnou do shellu, změní ~/.codex, aniž bys viděl jak.

**Stručně**: DeepSeek nabízí skript, který přepíše nastavení Codexu; nejdřív ho stáhni a přečti.

**Proč to funguje**: Dokumentovaný skript vyžaduje Codex 0.164 nebo novější, zapíše ~/.codex/models.json a do config.toml přidá providera deepseek s wire_api = "responses". Klíč ukládá do experimental_bearer_token. Volba 9 obnoví předchozí nastavení.

**Postup**

1. Zazálohuj ~/.codex/config.toml.
2. Skript stáhni do souboru a přečti.
3. Spusť ho, jen když se změnami souhlasíš, a model_reasoning_effort pak nastav podle úkolu.

```text
cp ~/.codex/config.toml ~/.codex/config.toml.bak
curl -fsSL https://cdn.deepseek.com/api-docs/codex-deepseek-setup-en.sh -o codex-deepseek-setup.sh
less codex-deepseek-setup.sh
```

**Co tě to stojí**: API klíč skončí v konfiguračním souboru jako prostý text; omez k němu práva.

**Jak ověřit, že to funguje**: Po spuštění porovnej config.toml se zálohou a ověř, že se změnily jen očekávané klíče.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: bash <(curl ...) bez přečtení skriptu.

**Zdroje**

- [DeepSeek API docs: Integrate with Codex](https://api-docs.deepseek.com/quick_start/agent_integrations/codex), úroveň A, ověřeno 2026-12-28
