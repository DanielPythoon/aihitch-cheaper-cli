---
id: codex-reasoning-effort
tool: codex-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Přizpůsob reasoning effort obtížnosti úkolu"
---
# Přizpůsob reasoning effort obtížnosti úkolu

**Co to řeší**: Maximální effort na rutinní práci zvyšuje výstup uvažování, aniž by zaručil lepší odpověď.

**Stručně**: Low měl v zaznamenaném lookupu menší output; před tvrzením o úspoře ověř kvalitu.

**Proč to funguje**: model_reasoning_effort řídí rozpočet modelu na uvažování. Nastav ho v config.toml nebo v profilu; od 0.180 přijímají --effort i codex exec a codex review. Forma s -c je od 0.175 zastaralá, ale pro tento klíč se pořád přijímá.

**Postup**

1. Sestav kritéria správnosti.
2. Na stejné úloze změř low a svou běžnou úroveň.
3. Přejdi výš, jen když low kritériím nevyhoví.

```text
# config.toml
model_reasoning_effort = "low"

# one run, Codex 0.180+
codex exec --effort low --json 'YOUR FIXED TASK'
```

**Co tě to stojí**: Těžké úlohy s architekturou nebo laděním mohou potřebovat vyšší effort.

**Jak ověřit, že to funguje**: Zkontroluj turn.completed usage.reasoning_output_tokens a ověř odpověď.

**Doklad úspory**: změřená benchmarkem; Tři běhy se záznamem spotřeby na každý effort na Codex CLI 0.149.0; low mělo medián výstupních tokenů o 29,2 % nižší než max. Smyčka texty těchto devíti odpovědí zahodila, takže jejich kontrolu kvality nelze zpětně ověřit. Samostatný archivovaný vzorek událostí s nízkým effortem odpověděl správně. Bez přepočtu na dolary, protože běhy čerpaly kapacitu předplatného.

**Kontrola kvality**: neúplná: dochovalo se devět událostí o spotřebě, ale události s odpověďmi ne; jeden samostatný vzorek s nízkým effortem prošel

**Zdroje**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), úroveň A, ověřeno 2026-12-27
- [Codex CLI 0.180.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.180.0), úroveň A, ověřeno 2026-12-27
- [Codex CLI 0.175.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.175.0), úroveň A, ověřeno 2026-12-27
