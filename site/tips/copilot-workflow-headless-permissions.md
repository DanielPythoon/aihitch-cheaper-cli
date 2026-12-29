---
id: copilot-workflow-headless-permissions
tool: copilot-cli
category: workflow
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "V neinteraktivním režimu dej úzká oprávnění místo --allow-all"
---
# Run headless with narrow permissions instead of --allow-all

**What it fixes**: An unattended run with full permissions can do anything your account can.

**In Czech**: Povol jen nástroje, které úkol potřebuje; zákaz platí i při --allow-all.

**Why it works**: --allow-tool and --deny-tool take patterns such as shell(git:*), and deny rules take precedence. A local sandbox exists but is off by default.

**Do this**

1. Allow only the commands the job runs.
2. Deny pushing and other irreversible commands.
3. Turn on /sandbox enable for unfamiliar code.

```text
copilot -p "summarise the last five commits" -s --allow-tool='shell(git:*)' --deny-tool='shell(git push)'
```

**What it costs you**: A blocked tool can stall the task. The local sandbox is lighter isolation than a container.

**How to verify it worked**: Ask for a denied command and check that it is refused; /sandbox status shows the sandbox.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
- [Best practices for GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/cli-best-practices), tier A, accessed 2026-12-28
