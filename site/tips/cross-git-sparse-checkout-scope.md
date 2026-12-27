---
id: cross-git-sparse-checkout-scope
tool: cross-tool
category: reading-strategy
evidence: REPORTED
applies_from: "git 2.25+ (checked on 2.54.0)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Dej agentovi jen část monorepa přes sparse checkout"
---
# Give the agent only part of a monorepo with sparse checkout

**What it fixes**: In a large monorepo, every grep, glob, and listing returns hits from unrelated packages.

**In Czech**: Sparse worktree obsahuje vybrané složky a k nim soubory z kořene a nadřazených složek. Vyhledávání a výpisy zůstanou malé.

**Why it works**: git sparse-checkout set <dirs> limits the working tree to those directories (cone mode) and also keeps files in the root and in parent folders. Agents search what is on disk, so they see only that part, while history and other branches stay intact. Git marks the command as experimental.

**Do this**

1. Create a separate worktree for the task.
2. Run git sparse-checkout set with the package and its shared code.
3. Run builds and full tests in a full checkout or in CI.

```text
git worktree add ../repo-payments -b task/payments
cd ../repo-payments
git sparse-checkout set packages/payments packages/shared
```

**What it costs you**: The agent cannot see dependencies outside the selected folders and may miss callers.

**How to verify it worked**: Compare the number of grep hits for a common word in the full checkout and in the sparse worktree.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [git-sparse-checkout documentation](https://git-scm.com/docs/git-sparse-checkout), tier A, accessed 2026-12-27
