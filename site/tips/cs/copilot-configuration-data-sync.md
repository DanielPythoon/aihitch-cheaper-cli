---
id: copilot-configuration-data-sync
tool: copilot-cli
category: configuration
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Rozhodni, co Copilot CLI nahrává a z čeho se učí"
---
# Rozhodni, co Copilot CLI nahrává a z čeho se učí

**Co to řeší**: Historie session s kódem a cestami odchází z počítače, aniž bys o tom vědomě rozhodl.

**Stručně**: Lokální session se ve výchozím stavu synchronizují do GitHub účtu; synchronizace, telemetrie a trénování mají samostatné přepínače.

**Proč to funguje**: --sync-session=off nebo remoteExport false nahrávání zastaví (vzdálené ovládání ho znovu zapne). --disable-client-telemetry vypne jen telemetrii klienta. Od 24. 4. 2026 mohou být u individuálních tarifů data z interakcí použita k trénování, pokud to v nastavení účtu nevypneš.

**Postup**

1. Nastav remoteExport na false.
2. V nastavení Copilotu na github.com vypni trénování na svých datech.
3. Pro citlivou práci zvaž vlastní model s COPILOT_OFFLINE=true.

```text
copilot --sync-session=off --disable-client-telemetry
```

**Co tě to stojí**: Přijdeš o historii napříč zařízeními. Už nahrané session zůstanou, dokud je nesmažeš.

**Jak ověřit, že to funguje**: Znovu načti nastavení na github.com; nová session by se neměla objevit mezi synchronizovanými.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Session data in Copilot](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/session-data), úroveň A, ověřeno 2026-12-28
- [GitHub Copilot CLI configuration directory](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference), úroveň A, ověřeno 2026-12-28
- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
- [Using your own LLM models in Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-llm-models), úroveň A, ověřeno 2026-12-28
- [Managing your Copilot policies](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies), úroveň A, ověřeno 2026-12-28
