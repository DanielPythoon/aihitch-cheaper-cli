---
id: cross-router-caution
tool: cross-tool
category: model-routing
evidence: REPORTED
applies_from: "Router repository state accessed 2026-12-27"
verified: 2026-12-27
effort: 120 min
savings: unquantified
risk: high
origin: new
title_cs: "Ber third-party router jako bezpečnostní projekt"
---
# Ber third-party router jako bezpečnostní projekt

**Co to řeší**: Články o nákladech vydávají výměnu providera za neškodnou úpravu konfigurace.

**Stručně**: Router může snížit cenu providera, ale dostává prompty, kód, credentials i tool traffic.

**Proč to funguje**: Routery přeposílají provoz kompatibilní s API a přidávají další hranici důvěry, kompatibility a pravidel.

**Postup**

1. Zkontroluj podmínky dodavatele i zaměstnavatele pro přesnou cestu dat.
2. Projdi zdrojový kód, nasazení, logování a ukládání přihlašovacích údajů.
3. Dokud není prokázaná kompatibilita, používej jen na repozitáře bez citlivých dat.

```text
# No universal copy-paste recommendation: perform a security and policy review first.
```

**Co tě to stojí**: Možné úspory u providera přinášejí rizika pro soukromí, podmínky služby, spolehlivost a chování modelu.

**Jak ověřit, že to funguje**: Potvrď umístění dat, dobu uchovávání, rozsah přihlašovacích údajů, identitu modelu, kompatibilitu volání nástrojů a auditovaný postup návratu zpět.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Vyřešené rozpory**

- Projekt dokumentuje funkce směrování a nákladů; nedokazuje, že každá kombinace providera a účtu je v souladu s pravidly nebo levnější na jeden správný výsledek.

**Zdroje**

- [claude-code-router](https://github.com/musistudio/claude-code-router), úroveň B, ověřeno 2026-12-27
