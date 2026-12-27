---
id: cc-tools-hook-filter-tests
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Výstup testů filtruj automaticky hookem PreToolUse"
---
# Výstup testů filtruj automaticky hookem PreToolUse

**Co to řeší**: Ruční filtrování funguje, jen když si na něj někdo vzpomene; jeden nefiltrovaný běh testů může přidat tisíce řádků, které každý další tah znovu čte.

**Stručně**: Hook přepíše testovací příkaz, aby do kontextu šel jen konec výstupu. Nespoléhá na to, že si model vzpomene.

**Proč to funguje**: Hook PreToolUse na Bash vrací hookSpecificOutput.updatedInput s přepsaným příkazem. updatedInput nahrazuje celý vstup nástroje, takže hook nový příkaz slučuje s původním vstupem. Oficiální příklad posílá výstup do tail a ztrácí návratový kód testů; přidání set -o pipefail ho zachová.

**Postup**

1. Ulož skript níže jako ~/.claude/hooks/filter-test-output.sh a nastav mu práva ke spuštění.
2. Zaregistruj ho pod hooks.PreToolUse s matcherem Bash.
3. Regulární výraz drž přísný, aby se přepisovaly jen čisté testovací příkazy.
4. Ve /hooks zkontroluj, že je aktivní.

```text
// ~/.claude/settings.json
{"hooks":{"PreToolUse":[{"matcher":"Bash","hooks":[{"type":"command","command":"~/.claude/hooks/filter-test-output.sh"}]}]}}

#!/bin/bash
# ~/.claude/hooks/filter-test-output.sh
input=$(cat)
cmd=$(echo "$input" | jq -r '.tool_input.command')
pattern='^(npm test|pytest|go test)( [^;&|<>`$#\\[:cntrl:]]*)?$'
if [[ "$cmd" =~ $pattern ]]; then
  filtered="set -o pipefail; $cmd 2>&1 | tail -n 100"
  echo "$input" | jq --arg c "$filtered" '{hookSpecificOutput:{hookEventName:"PreToolUse",updatedInput:(.tool_input + {command:$c})}}'
else
  echo '{}'
fi
```

**Co tě to stojí**: U velmi upovídaných sad testů může první selhání vypadnout z posledních 100 řádků; zvětši tail nebo přidej grep na chyby. Vyžaduje na stroji jq.

**Jak ověřit, že to funguje**: Pusť přes Claude padající test a potvrď, že výsledek nástroje ukazuje jen konec výstupu a pořád hlásí nenulový návratový kód.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Dokumentovaný příklad posílá výstup do tail bez pipefail, takže padající sada hlásí návratový kód 0.

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Hooks reference](https://code.claude.com/docs/en/hooks), úroveň A, ověřeno 2026-12-27
