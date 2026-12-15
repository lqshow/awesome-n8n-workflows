# Demo and Endpoint Verification

Templates 01-20 in this folder call zero-proxy Apify Actors via their synchronous dataset endpoint (`run-sync-get-dataset-items`), while templates 21 and 22 call live zero-auth public OpenAlex and OFAC endpoints directly using standard built-in n8n `httpRequest` and `code` nodes. Below are reproducible `curl` requests and expected JSON payloads for five representative workflows.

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
`Schedule Trigger -> Config (Query & Webhooks) -> HTTP Request (OpenAlex Public API) -> Code (Format & Route Funded Research) -> Switch (High-Impact Grant vs Standard R&D) -> Slack R&D Alerts / Google Sheets`

Sample API call (zero auth, matches the workflow HTTP Request node):

```bash
curl -sS "https://api.openalex.org/works?filter=awards.id:!null,authorships.countries:US&search=CRISPR&sort=publication_date:desc&per-page=5" \
  -H "User-Agent: vimplement-n8n-workflow/1.0"
```

Live browser checker: [vimplement-tools.pages.dev/research-grants-lookup](https://vimplement-tools.pages.dev/research-grants-lookup/)

## 5. Workflow 22: US Treasury OFAC Sanctions and Crypto Wallet Screening (`22_ofac_sanctions_crypto_kyc_alerts.json`)

Flow:
`Schedule Trigger or Webhook (/ofac-kyc-screen) -> HTTP Request (Live OFAC Endpoint) -> Code (Format & Classify OFAC Alert) -> Switch (Urgent Crypto / KYC Hit vs Standard SDN Update) -> Slack Compliance Alerts / Google Sheets`

Sample API call (zero auth, exact crypto wallet check):

```bash
curl -sS "https://vimplement-tools.pages.dev/api/ofac?q=0x098B716B8Aaf21512996dC57EB0615e2383E2f96&limit=5"
```

Live browser checker: [vimplement-tools.pages.dev/ofac-sanctions-checker](https://vimplement-tools.pages.dev/ofac-sanctions-checker/)

## Local Validation Performed

All 22 workflow files in this directory were verified offline for:
- Valid JSON syntax and n8n workflow structure (`name`, `nodes`, `connections`).
- Built-in n8n nodes only (`manualTrigger`, `scheduleTrigger`, `webhook`, `set`, `httpRequest`, `code`, `switch`, `emailSend`, `googleSheets`, `stickyNote`).
- Zero hardcoded API tokens, credentials, or live webhook URLs (placeholders only in the Config node, with alert output nodes disabled by default).
