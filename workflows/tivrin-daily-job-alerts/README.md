# Tivrin Daily Verified Job Alerts (MCP -> Slack / Discord)

Automatically fetch fresh direct company career-site job openings from Tivrin's zero-sign-in public Streamable HTTP MCP endpoint (`https://tivrin.com/mcp/public`) every weekday at 9:00 AM and deliver formatted alerts with employer-stated pay ranges to Slack or Discord.

## Quick Setup

1. Import `workflow.json` into n8n.
2. Set the environment variable `SLACK_OR_DISCORD_WEBHOOK_URL` to your Slack or Discord incoming webhook URL.
3. Optional: edit the `country`, `field`, or `posted_within_days` arguments inside the **Query Tivrin Public MCP (search_jobs)** node.
4. Activate the workflow.

## Links

- Public MCP docs: https://tivrin.com/connector
- Source repository: https://github.com/Tivrin/tivrin-mcp-server
