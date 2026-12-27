---
id: vibe-cost-output-retries
tool: mistral-vibe
category: cost-guardrails
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Hlídej opakování po uříznutých odpovědích"
---
# Hlídej opakování po uříznutých odpovědích

**Co to řeší**: Příliš malý strop výstupu může tutéž dlouhou odpověď naúčtovat sedmkrát.

**Stručně**: Odpověď uříznutá na limitu výstupu se zahodí a vyžádá znovu, až output_limit_retries krát (výchozí 6).

**Proč to funguje**: agent_max_output_tokens omezuje každý požadavek; 0 pošle strop, jen když ho provider vyžaduje. output_limit_retries = 0 ukončí tah při prvním uříznutí.

**Postup**

1. Nenastavuj agent_max_output_tokens příliš nízko.
2. V CI sniž output_limit_retries na 1 nebo 2.
3. Místo jedné obrovské odpovědi žádej menší soubory nebo záplaty.

```text
output_limit_retries = 1
# agent_max_output_tokens = 32000
```

**Co tě to stojí**: S menším počtem opakování selžou některé dlouhé úpravy, které by jinak uspěly.

**Jak ověřit, že to funguje**: V export.json přečti steps a důvod zastavení; outcome length znamená, že se narazilo na strop.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), úroveň A, ověřeno 2026-12-27
