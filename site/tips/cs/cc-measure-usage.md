---
id: cc-measure-usage
tool: claude-code
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: seed
title_cs: "Měř spotřebu podle způsobu placení"
---
# Měř spotřebu podle způsobu placení

**Co to řeší**: Dolarový odhad v session s předplatným není částka účtovaná na faktuře.

**Stručně**: Pro limity použij /usage a pro opakovatelné srovnání JSON telemetrii.

**Proč to funguje**: Claude hlásí spotřebu tokenů i rozpad po modelech; u předplatného může být zobrazena cena odpovídající API, ne skutečné další účtování.

**Postup**

1. Zaznamenej model, verzi CLI, způsob účtování a údaje o cache.
2. Obě varianty zopakuj aspoň třikrát.
3. Uveď správnost a medián s rozpětím.
4. Na tarifech Pro, Max, Ultra, Team nebo Enterprise si v /usage projdi rozpad po skills, subagentech, pluginech a MCP serverech; než stiskem f použiješ doporučení, zkontroluj je (v2.1.305+).

```text
claude -p 'YOUR FIXED TASK' --output-format json
# interactive plan breakdown:
/usage
```

**Co tě to stojí**: Opakované benchmarky spotřebovávají skutečné peníze za API nebo kapacitu předplatného. Umělé testovací projekty nemusí odpovídat produkčním repozitářům.

**Jak ověřit, že to funguje**: Ověř, že JSON obsahuje usage, modelUsage, total_cost_usd a očekávanou odpověď.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), úroveň A, ověřeno 2026-12-27
