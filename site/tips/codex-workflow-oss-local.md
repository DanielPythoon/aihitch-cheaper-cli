---
id: codex-workflow-oss-local
tool: codex-cli
category: model-routing
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Mechanickou práci převeď na lokální modely přes --oss"
---
# Offload mechanical work to local models via --oss

**What it fixes**: Spending paid ChatGPT credits or API budget on repetitive mechanical edits burns quota needed for hard architecture.

**In Czech**: Offline formátování, šablony nebo citlivý refaktoring pusť přes Ollama či LM Studio s nulovou spotřebou API a kreditů.

**Why it works**: codex --oss --local-provider ollama (or lmstudio) switches the backend to a local open-weight model server.

**Do this**

1. Keep a strong local coding model running in Ollama or LM Studio.
2. Use --oss for bounded refactoring, lint fixes, or offline tasks.
3. Escalate back to frontier cloud models if multi-file reasoning stalls.

```text
codex --oss --local-provider ollama -s workspace-write 'Add JSDoc to exported helpers'
```

**What it costs you**: Local models have smaller context or weaker tool-calling accuracy on complex repos.; Requires local RAM/VRAM and battery/compute.

**How to verify it worked**: Verify /status shows no cloud plan credits consumed during the local run.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli), tier A, accessed 2026-12-27
- [Codex advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), tier A, accessed 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-12-27
