---
id: agy-workflow-headless-and-usage
tool: agy-cli
category: measurement
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sleduj /usage, /credits a skripty omez přes agy -p --print-timeout"
---
# Sleduj /usage, /credits a skripty omez přes agy -p --print-timeout

**Co to řeší**: Neomezené headless běhy nebo nepozorované vyčerpání kvóty přeruší práci uprostřed úlohy bez strukturovaného výstupu.

**Stručně**: Kvóty a kredity hlídej přes /usage a /credits a skriptované běhy agy -p ohranič pomocí --print-timeout a --json-schema.

**Proč to funguje**: agy -p podporuje --output-format json|stream-json, --json-schema a --print-timeout; /usage a /credits hlásí aktuální zbývající limity.

**Postup**

1. Před spuštěním těžkých sessions s více agenty zkontroluj /usage a /credits.
2. V CI a skriptech používej agy -p s --output-format json a --print-timeout.
3. V testech odděluj kvóty osobního přihlášení přes Google od účtování GEMINI_API_KEY / GCP.

```text
agy -p --output-format json --print-timeout 5m 'List modified files and test risk'
```

**Co tě to stojí**: Dosažení --print-timeout odpověď uřízne; JSON výstup pak hlásí finished_reason print_timeout.

**Jak ověřit, že to funguje**: Ověř, že JSON výstup odpovídá schématu a běh čistě skončí v rámci timeoutu.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
- [Antigravity pricing](https://antigravity.google/pricing), úroveň A, ověřeno 2026-12-27
