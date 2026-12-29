---
id: opencode-tools-mcp-deny
tool: opencode
category: tool-layer
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nepoužívané MCP servery vypni a nástroje zakaž"
---
# Nepoužívané MCP servery vypni a nástroje zakaž

**Co to řeší**: MCP nástroje a instrukce serverů zabírají kontext.

**Stručně**: Vypnutý server se nepřipojí a server se všemi nástroji zakázanými přijde i o instrukce.

**Proč to funguje**: mcp.servers.<name>.disabled nahrazuje klíč enabled z verze 1. Pravidla oprávnění nástroje schovají bez odpojení serveru.

**Postup**

1. Vypiš servery přes opencode mcp list.
2. Nepoužívané servery vypni celé.
3. Jednotlivé nástroje zakaž pravidlem.

```text
{
  "permissions": [ { "action": "context7_*", "resource": "*", "effect": "deny" } ]
}
```

**Co tě to stojí**: Ta schopnost v projektu chybí.

**Jak ověřit, že to funguje**: Porovnej tokeny prvního kroku.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode MCP servers](https://opencode.ai/docs/mcp-servers), úroveň A, ověřeno 2026-12-28
