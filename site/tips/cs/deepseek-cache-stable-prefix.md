---
id: deepseek-cache-stable-prefix
tool: deepseek
category: cache-economics
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Kvůli cache DeepSeeku drž začátek promptu stabilní"
---
# Kvůli cache DeepSeeku drž začátek promptu stabilní

**Co to řeší**: Změna na začátku, třeba časové razítko nebo seznam nástrojů, udělá z levného vstupu z cache vstup za plnou cenu.

**Stručně**: Cache je automatická a trefí jen shodný začátek.

**Proč to funguje**: Disková cache je ve výchozím stavu zapnutá a bez záruky trefuje uložené úseky začátku. Odpověď vrací prompt_cache_hit_tokens a prompt_cache_miss_tokens. K 28. prosinci 2026 stál vstup Flash mimo špičku za milion tokenů 0,003 USD při zásahu a 0,15 USD bez něj. cache_control se na Anthropic endpointu ignoruje.

**Postup**

1. Pevné instrukce a podklady dej na začátek a otázku na konec.
2. Na začátek nedávej aktuální čas ani náhodná id.
3. Na související otázky použij jednu session.

```text
curl -s https://api.deepseek.com/chat/completions \
  -H "Authorization: Bearer $DEEPSEEK_API_KEY" -H "Content-Type: application/json" \
  -d '{"model":"deepseek-flash","messages":[{"role":"user","content":"ping"}]}'
```

**Co tě to stojí**: Zásah není zaručený a nevyužitá cache se po hodinách až dnech maže.

**Jak ověřit, že to funguje**: Pošli dvakrát dlouhý shodný začátek a v usage přečti obě pole o cache. Jde o placený požadavek.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [DeepSeek API docs: Context caching](https://api-docs.deepseek.com/guides/kv_cache), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), úroveň A, ověřeno 2026-12-28
- [DeepSeek API docs: Anthropic API](https://api-docs.deepseek.com/guides/anthropic_api), úroveň A, ověřeno 2026-12-28
