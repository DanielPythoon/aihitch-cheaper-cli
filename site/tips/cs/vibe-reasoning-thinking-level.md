---
id: vibe-reasoning-thinking-level
tool: mistral-vibe
category: reasoning-budget
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Úroveň uvažování nastavuj podle úlohy"
---
# Úroveň uvažování nastavuj podle úlohy

**Co to řeší**: Tokeny na uvažování jsou výstupní tokeny, takže vysoká úroveň u rutinních úprav platí za přemýšlení, které nikdo nepotřebuje.

**Stručně**: /thinking nebo /effort v session a --thinking u nového běhu sníží uvažování u mechanické práce.

**Proč to funguje**: Úroveň je nastavení modelu; /thinking <level> v session se ukládá, kdežto --thinking platí pro jednu novou session a neukládá se. Vlastní agent, který má thinking ve svém souboru, přebije výběr v nabídce.

**Postup**

1. Na vyhledávání, přejmenování a formátování použij low.
2. Na diagnostiku a návrh ho zvyš.
3. Pro jednorázové a CI běhy použij --thinking.

```text
vibe --thinking low
# in a session:
/thinking low
```

**Co tě to stojí**: Nízké uvažování může diagnostiku ukončit příliš brzy. Nabídka úrovní závisí na modelu.

**Jak ověřit, že to funguje**: Porovnej výstupní tokeny stejné úlohy na dvou úrovních a zkontroluj, že oba výsledky projdou.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
