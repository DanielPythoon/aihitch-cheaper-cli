---
id: codex-measure-exec-json
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: seed
title_cs: "Sbírej per-turn JSON telemetrii"
---
# Sbírej per-turn JSON telemetrii

**Co to řeší**: Závěrečná textová odpověď neprozradí, jestli levněji vypadající varianta nepřečetla mnohem víc kontextu.

**Stručně**: codex exec --json zapisuje input, cached input, output i reasoning pro opakovatelnou analýzu.

**Proč to funguje**: Události JSONL obsahují spotřebu při dokončení tahu a dají se shrnout bez vytahování dat z terminálového rozhraní.

**Postup**

1. Použij pevný prompt a sandbox jen pro čtení.
2. Ulož všechny události, nejen poslední zprávu.
3. Než porovnáš spotřebu, ověř kvalitu odpovědi.

```text
codex exec --json --sandbox read-only --skip-git-repo-check 'YOUR FIXED TASK'
```

**Co tě to stojí**: Skriptované běhy spotřebovávají kapacitu tarifu nebo API a mohou přijít o interaktivní opravy.

**Jak ověřit, že to funguje**: Najdi turn.completed a ověř, že existují input_tokens, cached_input_tokens, output_tokens a reasoning_output_tokens.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), úroveň A, ověřeno 2026-12-27
