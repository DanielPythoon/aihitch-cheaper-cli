---
id: vibe-measure-weekly-limit
tool: mistral-vibe
category: measurement
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.8+"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Týdenní limit zkontroluj v /usage"
---
# Týdenní limit zkontroluj v /usage

**Co to řeší**: Když sleduješ jen měsíční ukazatel, může tě uprostřed úlohy zastavit týdenní limit.

**Stručně**: U tarifu Vibe s týdenním limitem ukazuje /usage vedle měsíce i týden a čas jeho obnovení.

**Proč to funguje**: Od 3.2.8 přidává /usage ukazatel za týden, pokud má tarif týdenní limit. U vyčerpaného týdne uvede čas obnovení v UTC a pro pokračování za příplatek lze zapnout pay-as-you-go.

**Postup**

1. Před dlouhou session nebo velkou delegovanou úlohou otevři /usage.
2. Zapiš si měsíční i týdenní ukazatel a čas obnovení.
3. Předem se rozhodni, jestli počkáš na obnovení, nebo budeš platit podle spotřeby.

```text
/usage
```

**Co tě to stojí**: Ukazatel říká, kolik kapacity zbývá, ne která úloha ji spotřebovala. U API a Codestral klíčů pohled na tarif není.

**Jak ověřit, že to funguje**: Otevři /usage s klíčem tarifu Vibe a zkontroluj, že část o tarifu ukazuje týden; tarif bez týdenního limitu ukazuje jen měsíc.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), úroveň A, ověřeno 2026-12-27
