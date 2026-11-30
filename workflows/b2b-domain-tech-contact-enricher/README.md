# B2B Domain Tech-Stack, Email & DNS Enricher (Apify)

Importable n8n workflow built exclusively with **built-in n8n nodes** (`Manual Trigger`, `Set`, `HTTP Request`) that enriches a list of public company domains with tech-stack fingerprints, public business contacts, social links, and parallel DNS MX/SPF/DMARC intelligence, then flattens the output into CRM-ready columns.

## What It Extracts

- **Public business contacts:** `primaryEmail` (decodes Cloudflare `data-cfemail`, `[at]`/`&#64;`, `mailto:`, and JSON-LD `@graph`), `phones` (`tel:` + JSON-LD), and social profiles (`linkedin`, etc.).
- **75+ tech-stack fingerprints:** Shopify/DTC apps (`Klaviyo`, `Gorgias`, `Judge.me`, `Recharge`, `Shop Pay`, etc.), WordPress SMB plugins (`Elementor`, `WooCommerce`, `Yoast`, etc.), and B2B SaaS tools.
- **Parallel DNS intelligence:** `MX` email provider (Google Workspace, Microsoft 365, Zoho, Proton, Proofpoint, etc.), `SPF` ESP/SaaS vendors, and `DMARC` policy — returned even when HTTP hits a WAF challenge.
- **Lead readiness score:** `0-100` numeric score for CRM triage.

## Dependencies

- **n8n:** Built-in nodes only (no community nodes required).
- **Apify account & API token:** Set `APIFY_TOKEN` in your n8n environment (or switch the HTTP Request node to a Header Auth credential). Calls `tnlam/b2b-domain-tech-contact-enricher` on Apify (free monthly Apify credit available; pay-per-event billing above free tier, `$0` on blocked/empty/failed domains).

## Setup Instructions

1. Download [`b2b-domain-enricher.n8n.json`](./b2b-domain-enricher.n8n.json) and import it in n8n (**Workflows -> Import from File**).
2. Configure the `APIFY_TOKEN` environment variable on your n8n instance.
3. Click **Execute Workflow** to test the 3 sample domains (`allbirds.com`, `apify.com`, `linear.app`), then replace **Sample Domains Input** with your Google Sheets, Airtable, CRM, or Webhook trigger.

See [`DEMO.md`](./DEMO.md) for an end-to-end sample request and flattened CRM output.

## Upstream & License

- **Starter kit & MCP configs (MIT):** https://github.com/N-Tien-L/b2b-domain-enricher-mcp-starter
- **Apify Store Actor:** https://apify.com/tnlam/b2b-domain-tech-contact-enricher
