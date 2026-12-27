---
id: cross-git-hooks-deterministic-gate
tool: cross-tool
category: workflow
evidence: VERIFIED
applies_from: "git 2.x (checked on 2.54.0)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Ať git hook chytí to, co by agent hledal draze"
---
# Let a git hook catch what an agent would discover expensively

**What it fixes**: Agents find formatting, type, and secret problems late, after reviewing code by reading it.

**In Czech**: Hook pre-commit nebo pre-push spustí lint, typy a testy se stručným výstupem. Funguje pro každé CLI i pro lidi, ještě než agent utratí tahy.

**Why it works**: Git runs hooks from core.hooksPath at commit and push time. A hook that prints only failing checks gives the agent a short, deterministic signal it can act on, and it works the same in Claude Code, Codex, and agy.

**Do this**

1. Put the hook in a versioned folder such as .githooks.
2. Make it executable with chmod +x and enable it with git config core.hooksPath .githooks.
3. Print only failures and the exit code.
4. Tell the agent never to bypass hooks with --no-verify.

```text
#!/bin/sh
# .githooks/pre-commit
out=$(npm run -s lint 2>&1) || { printf '%s\n' "$out" | tail -20; exit 1; }
out=$(npm run -s typecheck 2>&1) || { printf '%s\n' "$out" | tail -20; exit 1; }

# run once in the repository, not part of the hook
chmod +x .githooks/pre-commit
git config core.hooksPath .githooks
```

**What it costs you**: Slow hooks make every commit slower; keep the heavy suite in CI.; Agents may try --no-verify; forbid it in instructions.

**How to verify it worked**: Commit a file with a lint error and check that the hook blocks it with a short message the agent can fix.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [githooks documentation](https://git-scm.com/docs/githooks), tier A, accessed 2026-12-27
