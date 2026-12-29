---
id: gemini-measure-stats
tool: gemini-cli
category: measurement
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Tokeny a zásahy cache čti přes /stats"
---
# Tokeny a zásahy cache čti přes /stats

**Co to řeší**: Útrata není vidět a počítá se se slevou za cache, která nemusí platit.

**Stručně**: /stats model ukáže tokeny a kvótu po modelech; cachované tokeny uvidíš jen s API klíčem nebo Vertex AI.

**Proč to funguje**: /stats pokrývá jen session. Stránka o cache uvádí, že přihlášení Google účtem vytváření cachovaného obsahu nepodporuje, API klíč a Vertex AI ano.

**Postup**

1. Po několika krocích spusť /stats model.
2. Přes /stats tools zjisti, které nástroje se používají.
3. Účet zkontroluj v Google Cloud nebo AI Studiu.

```text
/stats model
/stats tools
```

**Co tě to stojí**: Platí jen pro session; rozhoduje faktura.

**Jak ověřit, že to funguje**: Počty s každým krokem rostou.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Gemini CLI command reference](https://geminicli.com/docs/reference/commands/), úroveň A, ověřeno 2026-12-28
- [Gemini CLI token caching](https://geminicli.com/docs/cli/token-caching/), úroveň A, ověřeno 2026-12-28
