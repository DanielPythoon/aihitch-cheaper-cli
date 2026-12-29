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
# Keep the prompt prefix stable for DeepSeek context caching

**What it fixes**: Changing early content such as timestamps or tool lists turns cheap cached input into full-price input.

**In Czech**: Cache je automatická a trefí jen shodný začátek.

**Why it works**: Disk caching is on by default and matches persisted prefix units on a best-effort basis. Responses report prompt_cache_hit_tokens and prompt_cache_miss_tokens. On 2026-12-28 Flash off-peak input cost 0.003 USD per million tokens on a hit and 0.15 USD on a miss. cache_control is ignored on the Anthropic endpoint.

**Do this**

1. Put fixed instructions and reference text first and the question last.
2. Do not put the current time or random ids at the start.
3. Reuse one session for related questions.

```text
curl -s https://api.deepseek.com/chat/completions \
  -H "Authorization: Bearer $DEEPSEEK_API_KEY" -H "Content-Type: application/json" \
  -d '{"model":"deepseek-flash","messages":[{"role":"user","content":"ping"}]}'
```

**What it costs you**: A hit is not guaranteed and unused cache is cleared after hours or days.

**How to verify it worked**: Send a long identical prefix twice and read the two cache fields in usage. This is a paid request.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [DeepSeek API docs: Context caching](https://api-docs.deepseek.com/guides/kv_cache), tier A, accessed 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), tier A, accessed 2026-12-28
- [DeepSeek API docs: Anthropic API](https://api-docs.deepseek.com/guides/anthropic_api), tier A, accessed 2026-12-28
