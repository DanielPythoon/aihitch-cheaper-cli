---
id: agy-delegation-scope-goal-swarm
tool: agy-cli
category: delegation
evidence: REPORTED
applies_from: "Antigravity CLI 1.6.4"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Ohranič /goal, /swarm a /boost dřív, než je spustíš"
---
# Ohranič /goal, /swarm a /boost dřív, než je spustíš

**Co to řeší**: Vágní /goal nebo /swarm pracuje přes mnoho tahů a několik agentů a může vyčerpat týdenní kvótu.

**Stručně**: Autonomní a multiagentní příkazy mají velký dosah a /goal nemá strop iterací.

**Proč to funguje**: Stránka o tarifech uvádí, že /goal běží bez stropu iterací, a doporučuje nejdřív /plan, jmenované soubory a ověřovací příkazy, lehčí modely pro jednoduché role a /usage před velkým během. Člen swarmu, který narazí na limit, se pozastaví a sám nepokračuje.

**Postup**

1. Spusť /usage a přečti si časy obnovení.
2. U velké změny nejdřív /plan.
3. Do /goal napiš přesné soubory, ověřovací příkaz a cílový stav; drobné úpravy nech jednomu agentovi.

```text
/usage
/goal Make the tests in tests/auth pass. Change only src/auth. Stop when the test command exits 0.
```

**Co tě to stojí**: Sepsání rozsahu zabere pár minut a agent se může zastavit před souvisejícími opravami.

**Jak ověřit, že to funguje**: Běh skončí na tvém cílovém stavu; porovnej /usage před a po.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Spustit /goal jednořádkovým přáním bez podmínky konce.

**Zdroje**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-28
- [Antigravity docs: Plans](https://antigravity.google/docs/plans), úroveň A, ověřeno 2026-12-28
