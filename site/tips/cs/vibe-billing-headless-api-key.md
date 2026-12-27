---
id: vibe-billing-headless-api-key
tool: mistral-vibe
category: measurement
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: medium
origin: new
title_cs: "Ověř, kdo platí běhy vibe -p"
---
# Ověř, kdo platí běhy vibe -p

**Co to řeší**: Platíš za spotřebu API vedle tarifu, o kterém sis myslel, že pokrývá všechno.

**Stručně**: Headless a CI běhy použijí exportovaný MISTRAL_API_KEY, i když interaktivní CLI jede přes přihlášený účet.

**Proč to funguje**: Po přihlášení v prohlížeči interaktivní CLI klíč ze shellu ignoruje, ale vibe -p, CI a VIBE_AUTH_MECHANISM=api_key ho dál respektují.

**Postup**

1. Spusť /whoami a zkontroluj přihlášeného uživatele a tarif.
2. Zkontroluj, jestli je v shellu, který spouští skripty, exportovaný MISTRAL_API_KEY.
3. Tam, kde má jít spotřeba z tarifu, ho zruš; počítá se i klíč uložený v $VIBE_HOME/.env nebo v klíčence systému.

```text
/whoami
# in the shell:
test -n "$MISTRAL_API_KEY" && echo 'API key is exported'
```

**Co tě to stojí**: Bez klíče potřebuje headless běh uložené přihlášení.

**Jak ověřit, že to funguje**: Porovnej stránku spotřeby API účtu před malým během vibe -p a po něm.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), úroveň A, ověřeno 2026-12-27
