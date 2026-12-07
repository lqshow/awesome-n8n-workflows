# Sprites Ads Workflows for n8n

Ready-to-import [n8n](https://n8n.io) workflows that run your ad accounts through the hosted
[Sprites](https://www.sprites.ai) MCP server (`https://mcp.sprites.ai/mcp`) with n8n's **MCP Client Tool**
and an AI Agent.

| Workflow | Trigger | What it does | Sprites tools it can use |
|---|---|---|---|
| [Weekly ad performance brief to Slack](weekly-ads-brief-slack.json) | Mondays 8:00 | Last 7 days vs the 7 before, per channel, three biggest movers, posted to Slack | `analyze` (read-only) |
| [Daily wasted ad spend check by email](daily-wasted-spend-email.json) | Daily 7:00 | Wasted spend, biggest first, with the fix Sprites queued for approval | `optimize` |
| [Weekly competitor ad watch to Slack](weekly-competitor-ads-slack.json) | Thursdays 9:00 | What your competitors are advertising now, plus three test ideas | `research` (read-only) |
| [Chat with your ad accounts](chat-with-ad-accounts.json) | n8n chat | Ask about Google, Meta, LinkedIn, TikTok, Reddit and Microsoft Ads in plain words | `analyze`, `optimize`, `research`, `create_creative`, `change`, `launch` |

Every change Sprites proposes waits as an approval card in Sprites. Nothing in your ad accounts changes
until a person approves it there.

## Use one

1. In n8n: **Workflows → Import from file** (or paste the JSON onto the canvas).
2. Open the **Sprites MCP** node and create an **MCP OAuth2 API** credential with server URL
   `https://mcp.sprites.ai/mcp`, then **Connect** and sign in to Sprites. You need a Sprites account with your ad
   accounts connected in its integrations menu.
3. Add an Anthropic credential to **Claude chat model** (or swap in another chat model node).
4. Fill in **Settings** (Slack channel id, email addresses, competitors), add the Slack or SMTP credential,
   run **Run it now** once, then activate.

Built and checked on n8n 2.48 (AI Agent 3.1, MCP Client Tool 1.4). Source and license: https://github.com/sprites-ai/n8n-workflows (MIT).

## Related

- Hosted server and client setup: [sprites-ai/ads-mcp-servers](https://github.com/sprites-ai/ads-mcp-servers)
- Official MCP Registry: `ai.sprites/ads`

MIT licensed.
