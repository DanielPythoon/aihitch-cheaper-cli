---
id: codex-plan-effort
tool: codex-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Odděl effort pro plán od effortu pro exekuci"
---
# Odděl effort pro plán od effortu pro exekuci

**Co to řeší**: Jedno globální vysoké nastavení přeplácí mechanické provádění poté, co jsou těžká rozhodnutí vyřešená.

**Stručně**: Codex má samostatný klíč plan_mode_reasoning_effort, takže plán nemusí vnucovat stejný budget každému implementačnímu turnu.

**Proč to funguje**: Rozpočty uvažování pro plánování a pro běžnou práci jsou samostatné zdokumentované klíče konfigurace.

**Postup**

1. Nejdřív nastav effort pro běžné provádění.
2. Effort pro plan mode nastav o stupeň výš jen u složité práce.
3. Obě fáze měř dohromady.

```text
model_reasoning_effort = "low"
plan_mode_reasoning_effort = "medium"
```

**Co tě to stojí**: Slabý plán může způsobit drahé předělávky.

**Jak ověřit, že to funguje**: Otevři plan mode a běžnou úlohu; potvrď zvolený effort v každé z nich i v záznamu spotřeby.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
