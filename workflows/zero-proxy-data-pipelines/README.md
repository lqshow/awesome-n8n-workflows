# Zero-Proxy Data & Alerting n8n Starter Pack

Four self-hosted n8n workflows built exclusively with built-in n8n nodes (`scheduleTrigger`, `httpRequest`, `code` v2 with `$input.all()`, `if`, `stickyNote`). Every workflow reads secrets strictly from `$env.*` environment variables (zero embedded credentials) and triggers live public data APIs for automated e-commerce monitoring, app churn triage, direct ATS job tracking, and developer launch tracking.

## Included Workflows

| # | File | Trigger | Purpose | Environment Variables |
|---|---|---|---|---|
| 01 | [`01_shopify_competitor_price_monitor.json`](./01_shopify_competitor_price_monitor.json) | Schedule (Daily) | Pulls Shopify storefront catalogs and installed app intelligence, filters in-stock SKUs with `maxDiscountPct >= 15`, and posts structured price-drop alerts to Slack/webhook. | `APIFY_TOKEN`, `SLACK_WEBHOOK_URL` |
| 02 | [`02_app_store_1star_churn_alerts.json`](./02_app_store_1star_churn_alerts.json) | Schedule (6h) | Queries unified iOS App Store & Google Play 1–2★ reviews with bug/billing/churn topic tags, triages urgent regressions, and notifies product/support channels. | `APIFY_TOKEN`, `SLACK_WEBHOOK_URL` |
| 03 | [`03_remote_tech_jobs_ats_tracker.json`](./03_remote_tech_jobs_ats_tracker.json) | Schedule (12h) | Queries direct Greenhouse, Ashby, and Lever ATS boards for engineering roles with salary and tech-stack metadata and routes matching openings to a webhook. | `APIFY_TOKEN`, `SLACK_WEBHOOK_URL` |
| 04 | [`04_hn_github_launch_radar.json`](./04_hn_github_launch_radar.json) | Schedule (Daily) | Tracks Show HN, GitHub Trending, and Product Hunt launches, ranks high-velocity developer releases, and posts clean Markdown digest alerts (`productUrl` / `discussionUrl`). | `APIFY_TOKEN`, `SLACK_WEBHOOK_URL` |

## Architecture

```text
Schedule Trigger
      │
      ▼
HTTP Request (Bearer $env.APIFY_TOKEN -> Live Public Data Endpoint)
      │
      ▼
Code v2 ($input.all() deterministic filter, triage & Markdown formatter)
      │
      ▼
IF Gate (matches > 0)
      └── True ──► Slack / Webhook Alert ($env.SLACK_WEBHOOK_URL)
```

## Prerequisites

- Self-hosted or cloud n8n `v1.90+` (built-in nodes only; `Code` nodes use `typeVersion: 2` with `$input.all()`).
- Free Apify API token (`$5/mo` free usage credit included) set as `APIFY_TOKEN` + destination `SLACK_WEBHOOK_URL`.
- Upstream repository with automated static + live validator (`scripts/validate-workflows.mjs`): [spleyapp/n8n-ai-data-workflows](https://github.com/spleyapp/n8n-ai-data-workflows).

See [`DEMO.md`](./DEMO.md) for copy-paste `curl` verification commands and real captured JSON outputs.
