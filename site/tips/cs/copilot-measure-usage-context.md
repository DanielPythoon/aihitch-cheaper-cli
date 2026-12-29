---
id: copilot-measure-usage-context
tool: copilot-cli
category: measurement
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zjisti, kam mizí kredity a kontext v Copilotu"
---
# Zjisti, kam mizí kredity a kontext v Copilotu

**Co to řeší**: Útrata není vidět, dokud nedojde měsíční příděl AI kreditů.

**Stručně**: /usage ukáže tokeny po modelech za session a /context to, co plní okno.

**Proč to funguje**: Při účtování podle spotřeby se tokeny převádějí na AI kredity (1 kredit = 0,01 USD, stav k 28. 12. 2026). /usage vypíše metriky session s tokeny po modelech; /context rozdělí okno na system prompt, instrukce, nástroje, MCP nástroje a zprávy.

**Postup**

1. Na začátku session spusť /context.
2. Po každém dokončeném úkolu spusť /usage.
3. Měsíční součet zkontroluj na github.com v Settings, Billing, AI usage.

```text
/context
/usage
```

**Co tě to stojí**: Webová stránka obvykle neumí přiřadit kredity ke konkrétnímu promptu nebo session.

**Jak ověřit, že to funguje**: Po session porovnej /usage se stránkou AI usage na github.com.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
- [Context management in Copilot CLI](https://docs.github.com/en/copilot/concepts/prompting-and-context/context-management), úroveň A, ověřeno 2026-12-28
- [Usage-based billing for individuals](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing), úroveň A, ověřeno 2026-12-28
