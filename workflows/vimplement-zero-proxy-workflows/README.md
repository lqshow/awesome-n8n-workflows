# vimplement Zero-Proxy Data and Alert Workflows (21 MIT Templates)

A collection of 21 importable n8n workflows built strictly with built-in n8n nodes (no community nodes required). Each workflow calls official government, regulatory, security, research, or B2B data APIs through zero-proxy Apify Actors and routes structured alerts to Slack, Discord, PagerDuty, email, or Google Sheets.

Browse the interactive template catalog and try 20 companion browser lookup tools with no signup at [vimplement-tools.pages.dev/n8n-templates](https://vimplement-tools.pages.dev/n8n-templates/).

## Included Workflows

| # | File | Trigger | Data Source and Purpose |
|---|---|---|---|
| 01 | [`01_nordic_b2b_brreg_enrich_verify.json`](./01_nordic_b2b_brreg_enrich_verify.json) | Manual | Chains Norway Brreg company and CEO lookup, website contact/tech enrichment, and DNS MX/SPF/DMARC email verification. |
| 02 | [`02_shopify_price_drop_monitor.json`](./02_shopify_price_drop_monitor.json) | Schedule | Monitors Shopify storefront JSON catalogs for price drops, discount percentages, and inventory changes. |
| 03 | [`03_docs_llms_txt_rag_ingest.json`](./03_docs_llms_txt_rag_ingest.json) | Manual | Crawls documentation sites via `/llms.txt` and `sitemap.xml` into clean 500-token Markdown RAG chunks. |
| 04 | [`04_ai_search_geo_client_audit.json`](./04_ai_search_geo_client_audit.json) | Manual | Audits domains for AI bot access in `robots.txt`, `sitemap.xml`, and `/llms.txt` readiness. |
| 05 | [`05_podcast_sponsor_lead_outreach.json`](./05_podcast_sponsor_lead_outreach.json) | Manual | Extracts active podcast host emails from Apple Podcasts and RSS feeds, then verifies MX/SPF/DMARC deliverability. |
| 06 | [`06_pdf_document_to_rag_chunks.json`](./06_pdf_document_to_rag_chunks.json) | Manual | Converts PDF, DOCX, PPTX, and XLSX documents into clean Markdown and 500-token RAG chunks. |
| 07 | [`07_career_site_ats_job_monitor.json`](./07_career_site_ats_job_monitor.json) | Schedule | Tracks hiring signals across 19 ATS platforms (Greenhouse, Lever, Ashby, Workday, and more). |
| 08 | [`08_prediction_market_odds_alerts.json`](./08_prediction_market_odds_alerts.json) | Schedule | Compares live Kalshi and Polymarket prediction market odds, spreads, and 24-hour volume shifts. |
| 09 | [`09_sam_gov_federal_contracts_alerts.json`](./09_sam_gov_federal_contracts_alerts.json) | Schedule | Polls SAM.gov US federal solicitations by NAICS code and set-aside with contracting officer emails. |
| 10 | [`10_sec_form_d_startup_funding_alerts.json`](./10_sec_form_d_startup_funding_alerts.json) | Schedule | Monitors SEC EDGAR Form D private startup funding filings with executive names and issuer phone numbers. |
| 11 | [`11_clinical_trials_biotech_alerts.json`](./11_clinical_trials_biotech_alerts.json) | Schedule | Tracks recruiting ClinicalTrials.gov v2 studies with biotech sponsors and principal investigator contacts. |
| 12 | [`12_openfda_recalls_510k_alerts.json`](./12_openfda_recalls_510k_alerts.json) | Schedule | Alerts on openFDA 510(k) medical device clearances and Class I/II/III enforcement recalls. |
| 13 | [`13_eu_ted_public_tenders_alerts.json`](./13_eu_ted_public_tenders_alerts.json) | Schedule | Monitors EU and Norway TED v3 active public procurement tenders. |
| 14 | [`14_usaspending_recompete_alerts.json`](./14_usaspending_recompete_alerts.json) | Schedule | Tracks USASpending.gov federal contract awards, grants, and prime contractor recompete timelines. |
| 15 | [`15_sec_form_4_insider_buying_alerts.json`](./15_sec_form_4_insider_buying_alerts.json) | Schedule | Alerts on SEC EDGAR Form 4 C-suite and director open-market insider buys and sells. |
| 16 | [`16_sec_form_13f_whale_holdings_tracker.json`](./16_sec_form_13f_whale_holdings_tracker.json) | Schedule | Tracks quarterly SEC EDGAR Form 13F institutional and hedge fund holdings by CIK. |
| 17 | [`17_federal_register_rules_executive_orders_alerts.json`](./17_federal_register_rules_executive_orders_alerts.json) | Schedule | Monitors US Federal Register Executive Orders, Final Rules, and Proposed Rules with EO 12866 flags. |
| 18 | [`18_fda_drug_shortages_approvals_alerts.json`](./18_fda_drug_shortages_approvals_alerts.json) | Schedule | Polls openFDA Drug Shortages and Drugs@FDA NDA/ANDA/BLA approvals with package NDCs and status changes. |
| 19 | [`19_sec_form_8k_cyber_ma_alerts.json`](./19_sec_form_8k_cyber_ma_alerts.json) | Schedule | Routes SEC Form 8-K filings by item code: Item 1.05 cyber breaches, Item 5.02 CEO changes, and Item 1.01/2.01 M&A. |
| 20 | [`20_cisa_kev_ransomware_cve_alerts.json`](./20_cisa_kev_ransomware_cve_alerts.json) | Schedule | Cross-checks US CISA KEV zero-days and NIST NVD CVE 2.0 entries, routing ransomware-confirmed CVEs to PagerDuty, urgent Slack, and email. |
| 21 | [`21_openalex_funded_research_alerts.json`](./21_openalex_funded_research_alerts.json) | Schedule | Tracks OpenAlex funded research papers with NIH/NSF/ERC grant IDs, corresponding authors, DOIs, and Open Access PDF links. |

## Dependencies

- **n8n version**: `1.94.1+` (self-hosted or n8n Cloud).
- **Built-in nodes only** (zero community nodes):
  - `n8n-nodes-base.manualTrigger`
  - `n8n-nodes-base.scheduleTrigger`
  - `n8n-nodes-base.set`
  - `n8n-nodes-base.httpRequest`
  - `n8n-nodes-base.code`
  - `n8n-nodes-base.switch`
  - `n8n-nodes-base.emailSend`
  - `n8n-nodes-base.googleSheets`
  - `n8n-nodes-base.stickyNote`
- **External API account**: An [Apify](https://apify.com) API token is required. Apify provides a free monthly platform credit tier, and the Actors run on pay-per-event pricing (`$1` to `$8` per 1,000 results, with no monthly SaaS subscription).
- **Optional alert destinations**: Slack incoming webhook URL, Discord webhook URL, PagerDuty Events v2 routing key, SMTP credential, or Google Sheets OAuth2 credential. Output nodes start disabled by default so you can enable only the channels you use.

## Setup Instructions

1. In n8n, go to **Workflows -> Import from File** and select any of the 21 `.json` files in this folder.
2. Open the **Config (Set Apify Token)** node at the start of the canvas.
3. Replace `YOUR_APIFY_TOKEN` with your Apify personal API token (or change the field to an expression such as `={{ $env.APIFY_TOKEN }}` on self-hosted n8n).
4. Adjust the query filters in the Config node (for example `itemCodes`, `daysBack`, `ransomwareOnly`, `agencies`, or `hasGrantsOnly`).
5. Enable the Slack, Discord, PagerDuty, Email, or Google Sheets nodes you want to receive alerts, and replace their placeholder webhook URLs or credentials.
6. Run **Test Workflow** once to inspect formatted items before activating the schedule trigger.

See [`DEMO.md`](./DEMO.md) for sample `curl` calls against the underlying Apify synchronous endpoints and the exact JSON payload structure processed by the workflow Code nodes.

## License and Upstream Repository

All 21 workflow templates and documentation are MIT licensed (see [`LICENSE`](./LICENSE)).

- Upstream toolkit repository (MCP server, `server.json`, and workflows): [bergvictor/vimplement-mcp-toolkit](https://github.com/bergvictor/vimplement-mcp-toolkit)
- Live zero-signup browser checkers and workflow browser: [vimplement-tools.pages.dev/n8n-templates](https://vimplement-tools.pages.dev/n8n-templates/)
