---
id: agy-measure-headless-finished-reason
tool: agy-cli
category: measurement
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20 (needs 1.4.11+)"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Useknutou headless odpověď poznáš podle finished_reason"
---
# Useknutou headless odpověď poznáš podle finished_reason

**Co to řeší**: Skripty berou částečnou odpověď jako úplnou a pak platí znovu za opravu škod dál v řetězci.

**Stručně**: S --output-format json má finished_reason hodnotu print_timeout, když odpověď useknul --print-timeout.

**Proč to funguje**: Od 1.4.11 obsahují výsledky json a stream-json pole finished_reason, když tah skončil předčasně: print_timeout, interrupted nebo error. Při normálním dokončení se pole vynechává. Od 1.5.0 navíc timeout tisku skončí s kódem 3.

**Postup**

1. Skriptovaným běhům přidej --output-format json.
2. Když je přítomné finished_reason, úlohu označ za neúspěšnou nebo ji zopakuj.
3. Ponech --print-timeout jako strop pro úlohy, které se utrhnou.

```text
agy -p "Summarize the diff" --output-format json --print-timeout 5m > out.json
jq -e 'has("finished_reason") | not' out.json || echo "partial answer"
```

**Co tě to stojí**: Příliš krátký timeout zahodí částečný běh; nastav ho podle změřených dob.

**Jak ověřit, že to funguje**: Spusť dlouhý prompt s velmi krátkým timeoutem a potvrď, že finished_reason je print_timeout.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless), úroveň A, ověřeno 2026-12-27
