---
id: gemini-configuration-privacy
tool: gemini-cli
category: configuration
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni statistiky použití a zakaž režim YOLO"
---
# Vypni statistiky použití a zakaž režim YOLO

**Co to řeší**: Statistiky se sbírají bez rozhodnutí a jeden přepínač umí schválit každý příkaz.

**Stručně**: privacy.usageStatisticsEnabled je ve výchozím stavu zapnuté; security.disableYoloMode zakáže schvalování všeho.

**Proč to funguje**: usageStatisticsEnabled je ve výchozím stavu true. Export telemetrie je vypnutý, ale po zapnutí je logPrompts true. --sandbox spouští nástroje v sandboxu.

**Postup**

1. Nastav oba klíče v ~/.gemini/settings.json.
2. Pokud exportuješ telemetrii, nastav logPrompts na false.
3. U cizího kódu použij --sandbox.

```text
{
  "privacy": { "usageStatisticsEnabled": false },
  "security": { "disableYoloMode": true }
}
```

**Co tě to stojí**: Prompty dál jdou poskytovateli modelu; tohle omezí jen statistiky a schvalování.

**Jak ověřit, že to funguje**: Po restartu se gemini --yolo odmítne.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), úroveň A, ověřeno 2026-12-28
