---
id: cross-git-diff-stat-first
tool: cross-tool
category: reading-strategy
evidence: VERIFIED
applies_from: "git 2.x (checked on 2.54.0)"
verified: 2026-11-30
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Review začni git diff --stat, pak jen podstatné soubory"
---
# Review with git diff --stat first, then only the files that matter

**What it fixes**: Reviews that start with a full git diff pull lockfiles, generated files, and snapshots into context.

**In Czech**: Souhrn --stat má pár řádků. Agent pak otevře diff jen u relevantních souborů, ne celou změnu.

**Why it works**: git diff --stat and --name-only summarize which files changed and by how much; git diff -- <path> shows one file. On a sample commit in our repo the stat was 105 bytes against 3,585 bytes for the full diff.

**Do this**

1. Start reviews with git diff --stat (or --name-only).
2. Exclude lockfiles and generated paths with pathspecs.
3. Ask for the diff of the files that matter.

```text
git diff --stat main...HEAD
git diff main...HEAD -- . ':(exclude)package-lock.json' ':(exclude)dist/'
git diff main...HEAD -- src/auth/
```

**What it costs you**: The agent can skip a file that looked unimportant in the stat.

**How to verify it worked**: Run the same review both ways and check that the targeted review finds the same issues.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [git-diff documentation](https://git-scm.com/docs/git-diff), tier A, accessed 2026-11-30
