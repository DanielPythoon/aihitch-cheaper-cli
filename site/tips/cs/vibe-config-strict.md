---
id: vibe-config-strict
tool: mistral-vibe
category: configuration
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Přísný režim ověří, že úsporná nastavení opravdu platí"
---
# Přísný režim ověří, že úsporná nastavení opravdu platí

**Co to řeší**: Nastavení, které vypadá správně, například [tools.grep], nic nedělá a varování se snadno přehlédne.

**Stručně**: strict_config = true nebo VIBE_STRICT_CONFIG=1 odmítne překlepy, zrušené a neúčinné klíče, ne jen varuje.

**Proč to funguje**: Vibe kontroluje uživatelskou konfiguraci, konfiguraci důvěryhodného projektu a aktivní profil agenta. Žádný nástroj grep neexistuje, takže [tools.grep] nemá účinek; hledání se řídí [tools.bash].

**Postup**

1. V CI nastav VIBE_STRICT_CONFIG=1.
2. Oprav každý nahlášený klíč.
3. vibe config schema vypíše všechna platná nastavení.

```text
# interactive start: an invalid config is refused before any prompt
VIBE_STRICT_CONFIG=1 vibe
vibe config schema > vibe.schema.json
```

**Co tě to stojí**: Jediný starý klíč zastaví celou úlohu.

**Jak ověřit, že to funguje**: Přidej překlep, například max_subagnets, a potvrď, že start session je odmítnut s návrhem opravy.

**Doklad úspory**: nevyčíslená; Odmítnutí reprodukováno lokálně na 3.2.9 bez jakéhokoli volání modelu.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Zkopírovat vylučovací vzory z [tools.grep] a předpokládat, že hledání je teď užší.

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
