# SEC EDGAR Form D Startup Funding Alerts

Daily scheduled n8n workflow that queries official **SEC EDGAR Form D & Form D/A** XML filings via a zero-proxy Apify Actor, filters out VC/PE pooled investment funds to isolate operating startups above a configurable USD threshold, deduplicates by `accessionNumber` into Google Sheets (`FundingFeed`), and sends formatted deal-flow alerts to Slack and/or Telegram.

## Architecture

```mermaid
flowchart LR
    A["Daily 08:00 UTC Schedule (7-Day Window)"] --> B["Apify SEC Form D Actor (Zero-Proxy XML)"]
    B --> C["Filter Operating Startups & Dedupe"]
    C --> D{"Qualifying Rounds?"}
    D -->|Yes| E["Google Sheets Upsert (FundingFeed)"]
    E --> F["Slack Alert"]
    E --> G["Telegram Alert"]
    D -->|No| H["No-Op"]
```

## Dependencies

- **n8n** v1.60+ / v2 (built-in nodes only: `scheduleTrigger`, `code`, `httpRequest`, `if`, `googleSheets`, `telegram`, `slack`, `noOp`)
- **Apify account** (`$5/month` free credit tier covers daily runs; pay-per-event above free tier) running public Actor [`neyugn/sec-edgar-form-d-mcp`](https://apify.com/neyugn/sec-edgar-form-d-mcp)
- **Google Sheets** OAuth2 credential + **Slack** and/or **Telegram** credential (disable whichever alert channel you do not use)

## Setup Instructions

1. Import `01-sec-form-d-funding-alerts.json` in n8n (`Workflows -> Add Workflow -> Import from File`).
2. Configure environment variables (zero hardcoded secrets):
   - `APIFY_TOKEN` (required): Personal API token from Apify Console
   - `MIN_FUNDING_USD` (optional, default `500000`): Minimum `totalAmountSoldUsd`
   - `MAX_FORM_D_FILINGS` (optional, default `25`): Max filings parsed per run (`1–50`)
   - `TELEGRAM_ALERT_CHAT_ID` (optional): Target Telegram chat/channel ID
3. Create a Google Sheet with a tab named **`FundingFeed`** and exact Row 1 headers:
   `accessionNumber`, `fileDate`, `entityName`, `industryGroup`, `totalAmountSoldUsd`, `totalOfferingAmountUsd`, `totalInvestors`, `location`, `leadExecutives`, `xmlUrl`
4. Replace `REPLACE_WITH_GOOGLE_SHEET_ID` and `REPLACE_WITH_SLACK_CHANNEL_ID`, attach credentials, and click **Execute Workflow** to verify.

See [DEMO.md](./DEMO.md) for sample input payload, filtered `FundingFeed` row output, and formatted alert text.

## License & Upstream

MIT License — upstream repository: [dvqn-neyugn/n8n-apify-b2b-workflows](https://github.com/dvqn-neyugn/n8n-apify-b2b-workflows).
