---
id: cc-context-background-spend
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (idleCompaction needs 2.1.290+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni spotřebu na pozadí, o kterou nestojíš"
---
# Vypni spotřebu na pozadí, o kterou nestojíš

**Co to řeší**: Spotřeba v dlouhé session roste, i když nikdo nepíše, protože tahy na pozadí posílají kontext znovu.

**Stručně**: Idle compaction, goal check-iny, návrhy promptů, zprávy z jiných session a smyčky mohou utrácet tokeny mezi tvými prompty.

**Proč to funguje**: Claude Code dokumentuje několik tahů při nečinnosti nebo automatických: /loop a naplánované úlohy posílají při každém spuštění celý kontext, cíle se v nečinnosti hlásí až třikrát, dlouho nečinné konverzace se mohou zkompaktovat a návrhy promptů po každé odpovědi spustí krátký požadavek. Každý z nich jde vypnout.

**Postup**

1. Zastav /loop a naplánované úlohy, které už nesleduješ.
2. Nastav idleCompaction na false (v2.1.290+).
3. Když nepoužíváš hlášení cílů, nastav CLAUDE_CODE_GOAL_CHECKIN_MINUTES=0.
4. Když návrhy promptů ignoruješ, nastav promptSuggestionEnabled na false.
5. Když do této session posílají zprávy jiné sessions, nastav crossSessionInbound na hold.

```text
// ~/.claude/settings.json
{
  "idleCompaction": false,
  "promptSuggestionEnabled": false,
  "crossSessionInbound": "hold"
}
# shell:
export CLAUDE_CODE_GOAL_CHECKIN_MINUTES=0
```

**Co tě to stojí**: Bez kompakce při nečinnosti se dlouhá session obnoví v plné velikosti. Zadržené zprávy z jiných sessions se nedoručí, dokud nebude crossSessionInbound nastaveno na accept. Bez hlášení čeká zaseknutý cíl na tebe.

**Jak ověřit, že to funguje**: Nech session hodinu nečinnou a porovnej /usage před a po, s nastavením i bez něj.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Claude Code settings](https://code.claude.com/docs/en/settings), úroveň A, ověřeno 2026-12-27
- [Interactive mode](https://code.claude.com/docs/en/interactive-mode), úroveň A, ověřeno 2026-12-27
- [Claude Code cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging), úroveň A, ověřeno 2026-12-27
