---
id: opencode-measure-stats
tool: opencode
category: measurement
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Rozpad útraty přes opencode stats"
---
# Rozpad útraty přes opencode stats

**Co to řeší**: S několika poskytovateli nevíš, který model spotřebuje rozpočet.

**Stručně**: opencode stats ukáže zaznamenanou spotřebu po dnech, modelech a projektech.

**Proč to funguje**: Příkaz sčítá lokální data session; --cost přidá ceny a tokeny.

**Postup**

1. Spouštěj ho jednou týdně.
2. Porovnej modely a pak projekty.
3. Zkontroluj i fakturu poskytovatele.

```text
opencode stats --days 7
opencode stats --models
opencode stats --cost
```

**Co tě to stojí**: Je to záznam OpenCode, ne tvoje faktura.

**Jak ověřit, že to funguje**: Po session se čísla změní.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode CLI commands](https://opencode.ai/docs/cli/commands), úroveň A, ověřeno 2026-12-28
