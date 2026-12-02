# Daily SEC Form D KYB & US Commercial Permits to Slack

Automated weekday 8:00 AM pipeline pulling structured SEC EDGAR Form D private placement filings and municipal commercial building permits into a Slack channel using pure `$env` variables (no hardcoded tokens).

## Architecture

1. **Schedule Trigger (`Weekdays 8AM Schedule`)**: Fires at `0 8 * * 1-5`.
2. **Apify Pure-HTTP Actors**: Calls [`intellifin-data/sec-form-d-kyb-mcp`](https://apify.com/intellifin-data/sec-form-d-kyb-mcp) and [`intellifin-data/us-building-permits-mcp`](https://apify.com/intellifin-data/us-building-permits-mcp) using `$env.APIFY_TOKEN` (no proxy credits required; pure HTTP government JSON/XML).
3. **Slack Digest**: Formats filtered filings and high-valuation commercial permits to `$env.SLACK_WEBHOOK_URL`.

## Required Environment Variables

- `APIFY_TOKEN`: Apify API token (pay-per-event HTTP runs; works within Apify free tier).
- `SLACK_WEBHOOK_URL`: Target Slack Incoming Webhook URL.

## Upstream & Docs

- MIT Source & MCP Client Configs: https://github.com/luxiaolei/b2b-permits-formd-mcp-workflows
- Managed 8AM Hosted Feed Alternative: https://tools.intellifin.org/signal-pipeline
