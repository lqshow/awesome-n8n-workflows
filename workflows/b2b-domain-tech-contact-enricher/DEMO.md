# Demo — B2B Domain Tech-Stack, Email & DNS Enricher

## Workflow Flow

```text
Manual Trigger -> Sample Domains Input (Set) -> Run Apify Domain Enricher (HTTP Request) -> Format CRM Columns (Set)
```

## Equivalent HTTP Request (Executed by Node 3)

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/tnlam~b2b-domain-tech-contact-enricher/run-sync-get-dataset-items?token=${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "domains": ["allbirds.com", "apify.com", "linear.app"],
    "followContactPages": true,
    "concurrency": 5,
    "timeoutSecs": 12
  }'
```

## Flattened CRM Output (Node 4: Format CRM Columns)

```json
{
  "domain": "apify.com",
  "status": "ok",
  "primaryEmail": "hello@apify.com",
  "phones": "",
  "emailProvider": "Google Workspace",
  "spfServices": "Google Workspace, HubSpot, SendGrid",
  "dmarcPolicy": "reject",
  "techStack": "Next.js, Cloudflare, Google Tag Manager, HubSpot, Intercom",
  "linkedin": "https://www.linkedin.com/company/apifytech",
  "leadReadinessScore": 85
}
```

> Domains behind strict WAF challenges or empty client-side SPA shells return `status: "blocked"` or `status: "empty"` at `$0` billed while still returning DNS MX/SPF/DMARC fields.
