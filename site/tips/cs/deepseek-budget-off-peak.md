---
id: deepseek-budget-off-peak
tool: deepseek
category: cost-guardrails
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Velké úlohy na DeepSeeku pouštěj mimo špičku"
---
# Velké úlohy na DeepSeeku pouštěj mimo špičku

**Co to řeší**: Stejná dávková úloha stojí dvojnásobek, když začne ve špičce.

**Stručně**: Ceny mimo špičku jsou poloviční oproti špičkovým.

**Proč to funguje**: Podle ceníku čteného 28. prosince 2026 je špička 01:00 až 04:00 a 06:00 až 10:00 UTC od pondělí do pátku mimo čínské státní svátky. Vše ostatní je mimo špičku.

**Postup**

1. Aktuální hodiny si ověř na stránce s ceníkem.
2. Přepočti na svůj čas: v zimním středoevropském čase je špička 02:00 až 05:00 a 07:00 až 11:00.
3. Dávkové refaktory, generování testů a indexaci spouštěj mimo tato okna.

```text
date -u +'%a %H:%M UTC'
```

**Co tě to stojí**: Čekání oddálí výsledek; interaktivní práce dopoledne zůstává za špičkovou cenu.

**Jak ověřit, že to funguje**: V exportu spotřeby je úloha účtovaná sazbou mimo špičku.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), úroveň A, ověřeno 2026-12-28
