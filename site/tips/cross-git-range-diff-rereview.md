---
id: cross-git-range-diff-rereview
tool: cross-tool
category: reading-strategy
evidence: REPORTED
applies_from: "git 2.19+ (checked on 2.54.0)"
verified: 2026-11-30
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Opakovaný review jen změn přes git range-diff"
---
# Re-review only what changed with git range-diff

**What it fixes**: A second review round re-reads the whole branch diff although only a few commits changed.

**In Czech**: Po rebase nebo opravách git range-diff ukáže, jak se každý commit změnil mezi dvěma verzemi větve. Agent nemusí dělat review všeho znovu.

**Why it works**: git range-diff compares two commit ranges and pairs matching commits, printing only the differences between their patches. It is built for exactly this re-review step.

**Do this**

1. Keep the old branch tip (the remote branch or a tag).
2. Run git range-diff old...new.
3. Ask the agent to review only the changed pairs.

```text
git range-diff origin/feature...feature
# or explicitly:
git range-diff main..<old-tip> main..<new-tip>
```

**What it costs you**: The output format takes some getting used to; give the agent one example.

**How to verify it worked**: Make one fix to a reviewed branch and check the range-diff shows only that commit.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [git-range-diff documentation](https://git-scm.com/docs/git-range-diff), tier A, accessed 2026-11-30
