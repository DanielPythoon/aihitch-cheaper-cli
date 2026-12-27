---
id: agy-tools-preinvocation-turn-cap
tool: agy-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Zastav nekonečné tahy hookem PreInvocation"
---
# Zastav nekonečné tahy hookem PreInvocation

**Co to řeší**: agy nedokumentuje pro interaktivní ani headless běhy uživatelský strop tahů a zacyklený agent dál volá model.

**Stručně**: Hook PreInvocation běží před každým voláním modelu a může vrátit terminationBehavior terminate. Strop nebo blokace pak nestojí žádné tokeny modelu.

**Proč to funguje**: PreInvocation dostává invocationNum (pořadí volání modelu od nuly) a může vrátit terminationBehavior "terminate" spolu s krokem errorMessage, který ukáže důvod. V režimu -p se tah označí jako chybný s nenulovým návratovým kódem. Hooky jsou v .agents/hooks.json (pracovní prostor) nebo ~/.gemini/config/hooks.json (globálně). Vložené zprávy zůstávají v historii, proto vkládej jen tehdy, když se obsah mění. Hook, který selže (nenulový kód, timeout, neplatný JSON), se ignoruje a agent pokračuje.

**Postup**

1. Ulož skript níže a nastav mu práva ke spuštění.
2. Zaregistruj ho pod PreInvocation v .agents/hooks.json.
3. Limit zvol podle změřeného počtu volání u svých úloh.
4. Ve /hooks zkontroluj, že je načtený.

```text
# file 1: .agents/hooks.json (do not copy this line)
{ "invocation-cap": { "PreInvocation": [ { "type": "command", "command": "./.agents/hooks/invocation-cap.sh" } ] } }

#!/bin/sh
# .agents/hooks/invocation-cap.sh
n=$(jq -r '.invocationNum')
if [ "$n" -ge 40 ]; then
  echo '{"injectSteps":[{"errorMessage":{"userMessage":"Invocation cap reached"}}],"terminationBehavior":"terminate"}'
else
  echo '{}'
fi
```

**Co tě to stojí**: Není uvedeno, jestli invocationNum počítá po tazích, nebo po konverzaci; než se na číslo spolehneš, ověř to testem výše. Rozbitý hook propouští: bez jq, se špatnou cestou nebo po timeoutu strop potichu neplatí. Vyžaduje jq.

**Jak ověřit, že to funguje**: Nastav strop 2, spusť vícekrokovou úlohu a potvrď, že běh skončí s danou zprávou a v režimu -p s nenulovým návratovým kódem.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: Hooks](https://antigravity.google/docs/hooks), úroveň A, ověřeno 2026-12-27
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
