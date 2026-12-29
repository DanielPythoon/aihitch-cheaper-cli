---
id: copilot-budget-session-limit
tool: copilot-cli
category: cost-guardrails
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před dlouhým nebo neinteraktivním během nastav strop kreditů"
---
# Před dlouhým nebo neinteraktivním během nastav strop kreditů

**Co to řeší**: Zacyklený agent může pálit kredity, i když se nikdo nedívá.

**Stručně**: --max-ai-credits nastaví měkký limit; neinteraktivní běh po jeho dosažení skončí.

**Proč to funguje**: Limit musí být aspoň 30 AI kreditů a je měkký: rozběhnutá odpověď ho může překročit. Podle nápovědy verze 1.0.129 platí pro celou aktuální konverzaci a /clear a /new vynulují spotřebované kredity, ale limit ponechají; jedna stránka dokumentace ale uvádí, že platí na každou odpověď.

**Postup**

1. Ve skriptech přidej k -p volbu --max-ai-credits.
2. Interaktivně použij /limits set max-ai-credits.
3. Pro tvrdý měsíční strop nastav na github.com rozpočet AI kreditů.

```text
copilot -p "run the tests and fix the first failure" --max-ai-credits 30
# interactive:
/limits set max-ai-credits 100
```

**Co tě to stojí**: Práce může skončit nedokončená. Funkce byla 28. 12. 2026 ve veřejném preview.

**Jak ověřit, že to funguje**: V /limits zkontroluj aktivní hodnotu a na malém běhu sleduj, že se na ní zastaví.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Setting a session limit in Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit), úroveň A, ověřeno 2026-12-28
- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
