---
id: agy-measure-usage-indicators
tool: agy-cli
category: measurement
evidence: REPORTED
applies_from: "Antigravity CLI 1.6.4"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zobraz kontext a kvótu přímo u promptu přes usageIndicators"
---
# Zobraz kontext a kvótu přímo u promptu přes usageIndicators

**Co to řeší**: Bez průběžného ukazatele zjistíš plný kontext nebo vyčerpanou kvótu, až když se práce zastaví nebo začne kompaktování.

**Stručně**: Volitelné usageIndicators drží na očích zaplnění kontextu, zbývající kvótu a čas do obnovení.

**Proč to funguje**: usageIndicators přijímá "context" (zaplnění okna vztažené k hranici automatického kompaktování), "quota" (zbývající kvóta aktivního modelu) a "reset" (čas do obnovení). Ve výchozím stavu je prázdné.

**Postup**

1. Otevři /config a zvol Usage Indicators, nebo pole nastav v settings.json.
2. Zapni nejdřív context, pak quota a reset.
3. Když procento kontextu roste, zkompaktuj nebo ukonči fázi.

```text
{
  "usageIndicators": ["context", "quota", "reset"]
}
```

**Co tě to stojí**: Na úzkém terminálu je stavová oblast plnější.

**Jak ověřit, že to funguje**: U promptu je ctx s procentem a ve stavovém řádku ukazatel kvóty.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-28
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-28
