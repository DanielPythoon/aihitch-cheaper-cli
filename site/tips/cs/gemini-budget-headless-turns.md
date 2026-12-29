---
id: gemini-budget-headless-turns
tool: gemini-cli
category: cost-guardrails
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Neinteraktivním během dej limit kroků"
---
# Neinteraktivním během dej limit kroků

**Co to řeší**: maxSessionTurns je ve výchozím stavu bez limitu, takže skript se může zacyklit.

**Stručně**: model.maxSessionTurns zastaví zacyklený běh; JSON výstup obsahuje statistiky tokenů.

**Proč to funguje**: Po překročení limitu neinteraktivní běh skončí s kódem 53. --approval-mode plan drží běh jen pro čtení a --output-format json vrací stats.

**Postup**

1. Nastav maxSessionTurns v nastavení projektu.
2. Na analýzy použij režim plan.
3. Loguj pole stats z každého běhu.

```text
# settings.json: { "model": { "maxSessionTurns": 10 } }
gemini -p "list TODO comments" --approval-mode plan --output-format json
```

**Co tě to stojí**: Limit kroků není limit peněz a může úkol zastavit v půlce.

**Jak ověřit, že to funguje**: Zkontroluj návratový kód a pole stats.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Gemini CLI headless mode](https://geminicli.com/docs/cli/headless/), úroveň A, ověřeno 2026-12-28
- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), úroveň A, ověřeno 2026-12-28
