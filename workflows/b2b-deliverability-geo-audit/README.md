# B2B Email Deliverability & AI Search GEO Workflows

Two MIT-licensed n8n workflows using built-in HTTP Request and Code nodes (no community nodes required):

1. **`01-b2b-outreach-deliverability-mailinblack-guard.json`** — Audits recipient domains/emails for MX, SPF, DMARC, DKIM, and enterprise anti-spam / challenge-response gateways (Mailinblack, Proofpoint, Mimecast, Sophos, Microsoft Defender) before B2B outreach.
2. **`02-weekly-ai-search-geo-llms-txt-monitor.json`** — Weekly monitor that checks `/llms.txt`, `/llms-full.txt`, 11 AI crawlers in `robots.txt` (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, etc.), and XML sitemaps, flagging GEO score regressions.

## Setup

1. Import either JSON file into your n8n instance (`Workflows -> Import from File`).
2. Set the environment variable `APIFY_TOKEN` in your n8n runtime (or attach an HTTP Header Auth credential).
3. Run once manually with a sample domain list, then activate the schedule/webhook trigger.

## Dependencies & Pricing Transparency

- **n8n nodes**: built-in nodes only (`Manual Trigger` / `Schedule Trigger`, `HTTP Request`, `Code`, `IF`).
- **External API**: calls the hosted Apify Actors [`b2b-email-deliverability-gateway-verifier`](https://apify.com/yannabadie/b2b-email-deliverability-gateway-verifier) and [`ai-search-geo-llms-txt-sitemap-auditor`](https://apify.com/yannabadie/ai-search-geo-llms-txt-sitemap-auditor). An Apify account is required (free tier available; pay-per-event pricing for larger batches).
- **Upstream MIT repository** (also includes Make.com blueprints, MCP config, and zero-dependency Python CLIs): [yannabadie/apify-b2b-deliverability-geo-workflows](https://github.com/yannabadie/apify-b2b-deliverability-geo-workflows).
