---
id: vibe-measure-weekly-limit
tool: mistral-vibe
category: measurement
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.8+"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Týdenní limit zkontroluj v /usage"
---
# Check the weekly limit in /usage

**What it fixes**: Watching only the monthly gauge can leave you stopped by the week in the middle of a task.

**In Czech**: U tarifu Vibe s týdenním limitem ukazuje /usage vedle měsíce i týden a čas jeho obnovení.

**Why it works**: Since 3.2.8 /usage adds a gauge for the week when the plan has a weekly limit. A spent week is reported with its reset in UTC, and pay-as-you-go can be enabled to continue at extra cost.

**Do this**

1. Open /usage before a long session or a large delegated job.
2. Note both the monthly and the weekly gauge and the reset time.
3. Decide in advance whether to wait for the reset or to pay as you go.

```text
/usage
```

**What it costs you**: The gauge shows capacity, not which task used it.; API and Codestral keys have no plan view.

**How to verify it worked**: Open /usage with a Vibe plan key and check that the plan part shows the week; a plan without a weekly limit shows only the month.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), tier A, accessed 2026-12-27
- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), tier A, accessed 2026-12-27
