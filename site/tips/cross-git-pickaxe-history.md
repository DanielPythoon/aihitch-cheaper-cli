---
id: cross-git-pickaxe-history
tool: cross-tool
category: reading-strategy
evidence: VERIFIED
applies_from: "git 2.x (checked on 2.54.0)"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Kdy se něco změnilo, najdi přes git log -S"
---
# Find when something changed with git log -S

**What it fixes**: Asking an agent why or when code changed makes it page through logs and diffs, filling context with unrelated history.

**In Czech**: git log -S a -G vrátí přesně ty commity, které řetězec přidaly nebo odebraly. Agent nemusí číst historii soubor po souboru.

**Why it works**: -S<string> lists commits that change the number of occurrences of the string; -G<regex> lists commits whose diff lines match the regex. Combined with --oneline and a path, the answer is a few lines, and git show on one commit gives the detail.

**Do this**

1. Ask the agent to start history questions with git log -S or -G.
2. Limit to a path when you can.
3. Open only the matching commit with git show.

```text
git log -S'featureFlag' --oneline -- src/
git log -G'timeout[[:space:]]*=' --oneline -- config/
git show <commit> -- <file>
```

**What it costs you**: Finds textual changes only; renames and moved logic need git log --follow or -M.

**How to verify it worked**: Ask when a known string was introduced and check the agent reaches the right commit with one log call.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [git-log documentation](https://git-scm.com/docs/git-log), tier A, accessed 2026-12-27
