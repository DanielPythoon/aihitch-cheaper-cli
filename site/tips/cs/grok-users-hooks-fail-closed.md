---
id: grok-users-hooks-fail-closed
tool: grok-cli
category: tool-layer
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: community
title_cs: "U hooků v Groku, které mají blokovat, nastav failClosed"
---
# U hooků v Groku, které mají blokovat, nastav failClosed

**Co to řeší**: Bezpečnostní hook může tiše přestat chránit, když se jeho skript rozbije.

**Stručně**: Od uživatelů: hook, který spadne nebo vyprší, ve výchozím stavu volání pustí.

**Proč to funguje**: Kód 2 zakazuje a kód 0 povoluje. Vypršení, pád a chybný výstup volání pustí, pokud není failClosed true; to platí pro PreToolUse a UserPromptSubmit.

**Postup**

1. Na zakázání skonči kódem 2.
2. U blokujících hooků nastav "failClosed": true.
3. Jednou skript schválně rozbij a ověř, že se volání zakáže.

```text
"hooks": [{ "type": "command", "command": "bin/safety-check.sh", "timeout": 10, "failClosed": true }]
```

**Co tě to stojí**: Rozbitý hook teď zastaví práci, dokud ho neopravíš.

**Jak ověřit, že to funguje**: Do kopie skriptu přidej exit 1: volání nástroje by mělo být zakázáno.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Flavio Copes: Grok Build guide](https://flaviocopes.com/grok-build/), úroveň B, ověřeno 2026-12-28
- [Grok Build docs: Getting started](https://docs.grok.com/build/overview), úroveň A, ověřeno 2026-12-28
