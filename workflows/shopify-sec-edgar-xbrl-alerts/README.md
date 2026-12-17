# Shopify Flash-Sale & SEC EDGAR XBRL Alert Starters for n8n

Two lightweight, self-host-friendly **n8n 1.94.1+** starter workflows that monitor competitor **Shopify SKU markdowns** and official **SEC EDGAR `10-K` / `10-Q` / `8-K` US-GAAP XBRL filings** over a single built-in `HTTP Request` node—no headless Chromium/Puppeteer Docker containers or community nodes required.

- **Open-Source MCP Companion (MIT):** [yy3350008-lgtm/apify-b2b-rag-mcp-server](https://github.com/yy3350008-lgtm/apify-b2b-rag-mcp-server)
- **Step-by-Step Guide:** [DEMO.md](./DEMO.md)

## Included Workflows

1. **[`shopify-flash-sale-starter.n8n.json`](./shopify-flash-sale-starter.n8n.json)** — Polls any Shopify storefront every 6 hours, normalizes multi-currency variant prices to `USD`, filters `discountPct >= 15`, and posts flash-markdown alerts to Slack.
2. **[`sec-edgar-xbrl-filing-starter.n8n.json`](./sec-edgar-xbrl-filing-starter.n8n.json)** — Polls SEC EDGAR every 12 hours for `10-K` / `10-Q` / `8-K` filings across a ticker watchlist (`NVDA`, `MSFT`, etc.), extracts normalized US-GAAP XBRL financial metrics, and sends instant Slack alerts.

## Dependencies

- **n8n `1.94.1+`** (uses **built-in nodes only**: `Schedule Trigger`, `HTTP Request`, `IF`, `Sticky Note`)
- **`APIFY_TOKEN`**: Free Apify account (`$5/month` recurring starter credit covers ~6,250 Shopify SKU checks or ~1,650 SEC XBRL chunks/month, no credit card needed) from [Apify Console -> Integrations](https://console.apify.com/settings/integrations)
- **`SLACK_WEBHOOK_URL`**: Standard Slack Incoming Webhook URL

## Setup Instructions

1. Export or configure environment variables in your n8n instance:
   ```bash
   export APIFY_TOKEN="apify_api_..."
   export SLACK_WEBHOOK_URL="https://hooks.slack.com/services/..."
   ```
2. Open n8n -> **Import from File** and select either `shopify-flash-sale-starter.n8n.json` or `sec-edgar-xbrl-filing-starter.n8n.json`.
3. Edit `storeUrls` or `tickersOrCiks` in the `HTTP Request` node body and click **Test workflow** (see [DEMO.md](./DEMO.md) for verified JSON outputs).
