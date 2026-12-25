# Apify n8n Automation Templates

Five MIT-licensed n8n workflows that call public Pay-Per-Event Apify Actors maintained by Kent (@0xnut6). Import one JSON file, supply your own Apify API token, replace the sample inputs, and run.

Upstream pack: [kentsmallt/apify-n8n-templates](https://github.com/kentsmallt/apify-n8n-templates)
Pages: [kentsmallt.github.io/apify-n8n-templates](https://kentsmallt.github.io/apify-n8n-templates/)

## Included workflows

| # | File | What it does | Actor |
|---|---|---|---|
| 01 | [01-email-mx-verifier-n8n.json](./01-email-mx-verifier-n8n.json) | Checks a lead list for MX, SPF, DMARC, disposable domains, role addresses and common typos, without SMTP probing. Splits rows into a clean list and a review/suppress list. | [apify-email-mx-verifier](https://apify.com/0xnut6/apify-email-mx-verifier) |
| 02 | [02-shopify-store-intel-n8n.json](./02-shopify-store-intel-n8n.json) | Reads public Shopify store metadata, product pricing, discounts and inventory signals. | [apify-shopify-store-intel](https://apify.com/0xnut6/apify-shopify-store-intel) |
| 03 | [03-website-tech-contact-extractor-n8n.json](./03-website-tech-contact-extractor-n8n.json) | Extracts public tech-stack signals and publicly listed business contact details from websites. | [apify-website-tech-contact-extractor](https://apify.com/0xnut6/apify-website-tech-contact-extractor) |
| 04 | [04-ai-readiness-geo-auditor-n8n.json](./04-ai-readiness-geo-auditor-n8n.json) | Audits websites for AI-search readiness, including llms.txt and AI crawler rules in robots.txt. | [apify-ai-readiness-geo-auditor](https://apify.com/0xnut6/apify-ai-readiness-geo-auditor) |
| 05 | [05-mcp-security-auditor-n8n.json](./05-mcp-security-auditor-n8n.json) | Reviews MCP configuration targets for leaked secrets (redacted), unpinned packages and related config risks. | [apify-mcp-security-auditor](https://apify.com/0xnut6/apify-mcp-security-auditor) |

## Setup

1. In n8n, use **Workflows → Import from File** and choose one JSON file from this folder.
2. Create an Apify API token in Apify Console → Settings → API & Integrations.
3. Expose it to n8n as the environment variable `APIFY_TOKEN`. The HTTP Request node sends `Authorization: Bearer <token>` from `$env.APIFY_TOKEN`. No token is stored in these files.
4. If your n8n instance blocks `$env` in expressions, set the HTTP Request node authentication to **Header Auth**, with name `Authorization` and value `Bearer <your token>`, and remove the Authorization header parameter.
5. Open the **Inputs** node, replace the sample list, and execute the workflow.

Each workflow follows the same shape:

`Manual Trigger → Inputs → Run Apify Actor (synchronous dataset items) → Format Rows → Route Results → two output branches`

The two output branches are placeholders. Connect them to Google Sheets, Slack, a CRM, or another n8n node.

## Dependencies

- n8n (self-hosted or cloud) with the built-in HTTP Request, Set, Code, IF and Manual Trigger nodes.
- An Apify account and API token. The Actors are Pay-Per-Event; check each Store page for the current price. Invalid, unreachable or timed-out inputs are not charged by these Actors.

## License

MIT. See the upstream repository license.
