# AURELIA B2B & E-Commerce Signal Monitors (3 Built-In Node Workflows)

Three ready-to-import n8n workflows using **built-in core n8n nodes only** (`scheduleTrigger`, `manualTrigger`, `webhook`, `httpRequest`, `if`, `code`, `googleSheets`, `stickyNote`) for monitoring Shopify competitor price/stock drift, ATS hiring velocity, and GDPR-safe B2B domain enrichment.

## Workflows Included

1. **`01_shopify_competitor_price_alert.json`** — Polls competitor Shopify storefronts every 6 hours (`onlyChanges: true`) and sends variant price, markdown, and stockout alerts to Slack or Telegram.
2. **`02_ats_hiring_signals_slack_digest.json`** — Daily 09:00 digest tracking net-new roles and engineering tech stack counts across Greenhouse, Lever, Ashby, SmartRecruiters, Workable, and Workday CXS.
3. **`03_b2b_domain_lead_enrichment_crm.json`** — Webhook/manual enrichment extracting GDPR-safe role emails, DNS MX/SPF/DMARC posture, `llms.txt`, and 150+ tech stack signals into CRM webhooks or Google Sheets.

## Setup

1. Import any `.json` file into n8n (`Import from File`).
2. Create an n8n **Query Auth** credential (`Name: token`, `Value: your Apify API token`) and attach it to the Apify `HTTP Request` node.
   - Or run the underlying MIT-licensed Python MCP/CLI servers self-hosted for free with zero Apify token:
     - [`tuan10208-prog/shopify-products-price-drift-mcp`](https://github.com/tuan10208-prog/shopify-products-price-drift-mcp)
     - [`tuan10208-prog/ats-hiring-signals-mcp`](https://github.com/tuan10208-prog/ats-hiring-signals-mcp)
     - [`tuan10208-prog/b2b-domain-lead-enricher-mcp`](https://github.com/tuan10208-prog/b2b-domain-lead-enricher-mcp)
3. Replace `REPLACE_WITH_*` destination webhook/sheet placeholders and activate the workflow.

## Live Open-Data Benchmarks Built With These Pipelines

- [Shopify DTC Pricing, Discount & Stock Benchmark](https://tuan10208-prog.github.io/shopify-dtc-pricing-benchmark/)
- [AI Startup Hiring & Tech Stack Radar](https://tuan10208-prog.github.io/ai-startup-hiring-radar/)
