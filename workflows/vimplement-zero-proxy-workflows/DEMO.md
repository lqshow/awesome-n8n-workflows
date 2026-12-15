# Demo and Endpoint Verification

Each workflow in this folder calls a zero-proxy Apify Actor via its synchronous dataset endpoint (`run-sync-get-dataset-items`) using standard built-in n8n `httpRequest` and `code` nodes. Below are reproducible `curl` requests and expected JSON payloads for four representative workflows.

You can also run live zero-signup browser lookups against the same public data feeds at [vimplement-tools.pages.dev](https://vimplement-tools.pages.dev).

## 1. Workflow 20: CISA KEV Zero-Day and Ransomware CVE Alerts (`20_cisa_kev_ransomware_cve_alerts.json`)

Flow:
`Schedule Trigger -> Config (Set Apify Token) -> HTTP Request (CISA KEV / NVD CVE API) -> Code (Format & Classify KEV Threat) -> Switch (Ransomware Confirmed vs Standard KEV) -> Urgent Slack / PagerDuty Events v2 / Email / Google Sheets`

Sample API call (matching the workflow HTTP Request node):

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/vimplement~cisa-kev-nvd-cve-vulnerabilities-api/run-sync-get-dataset-items" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -d '{
    "source": "kev",
    "ransomwareOnly": false,
    "minSeverity": "ALL",
    "daysBack": 30,
    "maxRecords": 10,
    "onlyNew": false
  }'
```

Sample dataset item consumed by the `Format & Classify KEV Threat` Code node:

```json
[
  {
    "cveId": "CVE-2026-0001",
    "vendor": "Example Vendor",
    "product": "Edge Appliance",
    "vulnerabilityName": "Authentication Bypass in Management Interface",
    "dateAddedToKev": "2026-12-10",
    "remediationDueDate": "2026-12-31",
    "knownRansomwareCampaignUse": "Known",
    "requiredAction": "Apply mitigations per vendor instructions or discontinue use of the product.",
    "inCisaKev": true
  }
]
```

Live browser checker: [vimplement-tools.pages.dev/cve-kev-lookup](https://vimplement-tools.pages.dev/cve-kev-lookup/)

## 2. Workflow 19: SEC Form 8-K Cyber Breach, CEO, and M&A Alerts (`19_sec_form_8k_cyber_ma_alerts.json`)

Flow:
`Schedule Trigger -> Config (Set Apify Token) -> HTTP Request (SEC Form 8-K API) -> Code (Format & Categorize 8-K Alert) -> Switch (Item 1.05 Cyber / Item 5.02 C-Suite / Item 1.01 M&A / Default) -> Slack / Discord / Email / Google Sheets`

Sample API call:

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/vimplement~sec-form-8k-material-events-api/run-sync-get-dataset-items" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -d '{
    "itemCodes": ["1.05", "5.02", "1.01"],
    "daysBack": 7,
    "maxFilings": 10,
    "onlyNew": false
  }'
```

Live browser checker: [vimplement-tools.pages.dev/sec-8k-events](https://vimplement-tools.pages.dev/sec-8k-events/)

## 3. Workflow 17: US Federal Register Rules and Executive Orders (`17_federal_register_rules_executive_orders_alerts.json`)

Flow:
`Schedule Trigger -> Config (Set Apify Token) -> HTTP Request (Federal Register API) -> Code (Format Regulatory Alert) -> Switch / Output Nodes (Slack, Discord, Email, Google Sheets)`

Sample API call:

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/vimplement~federal-register-rules-executive-orders-api/run-sync-get-dataset-items" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -d '{
    "documentTypes": ["RULE", "PRORULE", "PRESDOCU"],
    "daysBack": 7,
    "maxDocuments": 10,
    "onlyNew": false
  }'
```

Live browser checker: [vimplement-tools.pages.dev/federal-register](https://vimplement-tools.pages.dev/federal-register/)

## 4. Workflow 21: OpenAlex Funded Research Papers and Grants (`21_openalex_funded_research_alerts.json`)

Flow:
`Schedule Trigger -> Config (Set Apify Token) -> HTTP Request (OpenAlex API) -> Code (Format & Route Funded Research) -> Slack R&D Alerts / Google Sheets`

Sample API call:

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/vimplement~openalex-research-grants-authors-api/run-sync-get-dataset-items" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -d '{
    "hasGrantsOnly": true,
    "daysBack": 30,
    "openAccessOnly": true,
    "sortBy": "publication_date:desc",
    "maxWorks": 10,
    "onlyNew": false
  }'
```

Live browser checker: [vimplement-tools.pages.dev/research-grants-lookup](https://vimplement-tools.pages.dev/research-grants-lookup/)

## Local Validation Performed

All 21 workflow files in this directory were verified offline for:
- Valid JSON syntax and n8n workflow structure (`name`, `nodes`, `connections`).
- Built-in n8n nodes only (`manualTrigger`, `scheduleTrigger`, `set`, `httpRequest`, `code`, `switch`, `emailSend`, `googleSheets`, `stickyNote`).
- Zero hardcoded API tokens, credentials, or live webhook URLs (placeholders only in the Config node, with alert output nodes disabled by default).
