# Demo & Webhook Test Commands

## 1. Local Zero-Auth CLI Smoke Test (No n8n/Apify Token Needed)

```bash
uvx --from git+https://github.com/tuan10208-prog/shopify-products-price-drift-mcp shopify-products-price-drift-mcp --help
uvx --from git+https://github.com/tuan10208-prog/ats-hiring-signals-mcp ats-hiring-signals-mcp --help
uvx --from git+https://github.com/tuan10208-prog/b2b-domain-lead-enricher-mcp b2b-domain-lead-enricher-mcp --help
```

## 2. Triggering `03_b2b_domain_lead_enrichment_crm.json` via Webhook

```bash
curl -X POST "http://localhost:5678/webhook/b2b-lead-enrichment" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["linear.app", "posthog.com"], "includePersonalEmails": false}'
```

Expected normalized CRM payload fields per enriched domain:

```json
{
  "domain": "linear.app",
  "status": "enriched",
  "email_provider": "google_workspace",
  "dmarc_policy": "reject",
  "has_llms_txt": true,
  "is_hiring": true,
  "ats_provider": "ashby",
  "tech_stack_count": 4
}
```
