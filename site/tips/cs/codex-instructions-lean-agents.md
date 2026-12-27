---
id: codex-instructions-lean-agents
tool: codex-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž AGENTS.md konkrétní, ne prázdný"
---
# Drž AGENTS.md konkrétní, ne prázdný

**Co to řeší**: Smazání všech pokynů ušetří vstup, ale může způsobit opakované prozkoumávání a špatné příkazy.

**Stručně**: Kurátorované příkazy a omezení omezí znovuobjevování; duplikovaná próza a lint leakage tvoří bloat.

**Proč to funguje**: Codex skládá soubory AGENTS.md od kořene k pracovnímu adresáři; studie ukazují jak přínosy pečlivě vybraných souborů pro efektivitu, tak rozšířené nešvary v konfiguraci.

**Postup**

1. Ponech přesné příkazy pro build a testy, hranice a neočividné konvence.
2. Odstraň generované soupisy a obecné rady.
3. Úzká pravidla umísti blíž k jejich podstromu.

```text
# Audit size and duplicates
wc -c AGENTS.md
rg -n 'TODO|generated|always|never' AGENTS.md
```

**Co tě to stojí**: Přehnané ořezání nutí agenta znovu objevovat fakta o repozitáři.

**Jak ověřit, že to funguje**: Na reprezentativních úlohách porovnej dobu běhu a výstup u přijatých výsledků před úpravou a po ní.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Vyřešené rozpory**

- Jedna studie uvádí s AGENTS.md kratší dobu běhu a menší výstup; jiná nachází časté nešvary spojené s nafouklým kontextem. Obě podporují stručné, pečlivě vybrané pokyny, ne jejich smazání.

**Zdroje**

- [Codex AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md), úroveň A, ověřeno 2026-12-27
- [Repository instructions and coding-agent efficiency](https://arxiv.org/abs/2601.20404), úroveň B, ověřeno 2026-12-27
- [Configuration smells in coding-agent repositories](https://arxiv.org/abs/2606.15828), úroveň B, ověřeno 2026-12-27
