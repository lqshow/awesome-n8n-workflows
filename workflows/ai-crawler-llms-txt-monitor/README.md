# Weekly AI-Crawler & `/llms.txt` Monitor

Checks `/feed.xml`, `/llms.txt` (catching HTML soft-404 traps and missing `# H1`), and `/robots.txt` (flagging `Disallow: /` for `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`) every Monday at 09:00 UTC and sends a Slack/webhook alert if any check fails.

## Setup
1. Import `workflow.json` into n8n.
2. Replace `https://example.com` with your target domain in the 3 HTTP Request nodes.
3. Replace `https://hooks.slack.com/services/REPLACE_ME/REPLACE_ME/REPLACE_ME` with your webhook URL.

MIT — contributed by `torkild-alstad` (originally bundled with `entitysignal-geo-mcp`). Note: AI answer engines are probabilistic — valid files improve machine readability without guaranteeing rankings.
