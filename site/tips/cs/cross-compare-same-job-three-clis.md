---
id: cross-compare-same-job-three-clis
tool: cross-tool
category: workflow
evidence: VERIFIED
applies_from: "Cross-tool 2026-11-29"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: new
title_cs: "Znej stejnou páku ve všech třech CLI"
---
# Znej stejnou páku ve všech třech CLI

**Co to řeší**: Zvyk, který v jednom nástroji šetří tokeny, po přechodu jinam potichu chybí.

**Stručně**: Pravidla, pohled na kontext, úroveň uvažování, zhuštění, limity subagentů a headless režim mají Claude Code, Codex i Vibe, jen pod jinými jmény.

**Proč to funguje**: Každý nástroj má vlastní soubor, příkaz a klíč; konfigurace zkopírovaná mezi nástroji nic nedělá.

**Postup**

1. Otevři srovnávací tabulku v průvodci Začni tady.
2. Nastav obdobu v každém nástroji, který používáš.
3. Nekopíruj klíče mezi nástroji.

```text
Claude Code: CLAUDE.md, /context, /effort, /compact, claude -p
Codex: AGENTS.md, codex debug prompt-input, model_reasoning_effort, /compact, codex exec
Vibe: AGENTS.md, /context, /thinking, /compact, vibe -p
```

**Co tě to stojí**: Kromě času na ověření jsme žádný podstatný kompromis nenašli.

**Jak ověřit, že to funguje**: U každého řádku spusť příkaz v daném nástroji a potvrď, že na tvé verzi existuje.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), úroveň A, ověřeno 2026-12-27
- [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), úroveň A, ověřeno 2026-12-27
