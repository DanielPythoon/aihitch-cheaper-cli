---
id: deepseek-users-routed-cache
tool: deepseek
category: measurement
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "U přeprodávaných endpointů sleduj cache po jednotlivých požadavcích"
---
# Watch per-request cache reads on resold DeepSeek endpoints

**What it fixes**: An average hit rate hides single requests that re-read the whole conversation.

**In Czech**: Od uživatelů: pár ztracených prefixů může dělat čtvrtinu účtu, i když průměr vypadá dobře.

**Why it works**: A report on a hosted route (OpenCode Go with deepseek-v4.1-flash) found 25 of 1,526 large requests losing the cache, about 25% of cost, while the rest averaged 99% hits. Backend switching is suspected, not confirmed.

**Do this**

1. Export per-request usage.
2. Look for requests with cache read near zero in the middle of a session.
3. Compare the same work on the direct DeepSeek API.

```text
# look at cache read tokens per request, not only the session average
```

**What it costs you**: Comparing endpoints costs tokens.

**How to verify it worked**: The number of requests without cache is near zero on the endpoint you keep.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [opencode issue 75994: cached prefix lost on a hosted route](https://github.com/anomalyco/opencode/issues/75994), tier B, accessed 2026-12-28
