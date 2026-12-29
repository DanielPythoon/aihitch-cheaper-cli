---
id: copilot-workflow-headless-permissions
tool: copilot-cli
category: workflow
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "V neinteraktivním režimu dej úzká oprávnění místo --allow-all"
---
# V neinteraktivním režimu dej úzká oprávnění místo --allow-all

**Co to řeší**: Běh bez dozoru s plnými právy může cokoli, co tvůj účet.

**Stručně**: Povol jen nástroje, které úkol potřebuje; zákaz platí i při --allow-all.

**Proč to funguje**: --allow-tool a --deny-tool přijímají vzory jako shell(git:*) a zákaz má přednost. Existuje lokální sandbox, ale ve výchozím stavu je vypnutý.

**Postup**

1. Povol jen příkazy, které úloha spouští.
2. Zakaž push a další nevratné příkazy.
3. U cizího kódu zapni /sandbox enable.

```text
copilot -p "summarise the last five commits" -s --allow-tool='shell(git:*)' --deny-tool='shell(git push)'
```

**Co tě to stojí**: Zablokovaný nástroj může úkol zastavit. Lokální sandbox je slabší izolace než kontejner.

**Jak ověřit, že to funguje**: Zkus zakázaný příkaz a ověř, že ho odmítne; /sandbox status ukáže stav sandboxu.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
- [Best practices for GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/cli-best-practices), úroveň A, ověřeno 2026-12-28
