---
id: vibe-budget-ci-limits
tool: mistral-vibe
category: cost-guardrails
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Každý běh v CI omez čtyřmi limity"
---
# Každý běh v CI omez čtyřmi limity

**Co to řeší**: Agent bez dohledu může kroužit mezi voláním nástrojů a subagenty tak dlouho, dokud o to model žádá.

**Stručně**: --max-turns, --max-tokens, --max-price a --time-limit zastaví běh vibe -p, který se rozjel. Zastavený běh končí kódem 3.

**Proč to funguje**: Limity na tokeny a cenu platí pro kořenovou session i její subagenty. Jsou měkké: po dosažení limitu nezačne žádné další volání, ale už přijatá volání doběhnou.

**Postup**

1. V CI kroku nastav všechny čtyři limity.
2. Návratový kód 3 ber jako nedokončenou práci, ne jako úspěch.
3. Limity nastav podle změřených běhů a s rezervou.

```text
vibe -p 'fix the failing test' --trust --max-turns 30 --max-tokens 800000 --max-price 1.50 --time-limit 900 --output-dir out
```

**Co tě to stojí**: Těsný limit zahodí téměř dokončený běh. Cenové limity fungují jen u oceněných modelů.

**Jak ověřit, že to funguje**: Spusť běh s velmi nízkým --max-turns a potvrď návratový kód 3 a outcome turn_limit v out/export.json.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), úroveň A, ověřeno 2026-12-27
