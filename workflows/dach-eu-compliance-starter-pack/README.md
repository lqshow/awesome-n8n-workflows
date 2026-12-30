# DACH & EU Compliance Starter Pack (3 n8n Workflows)

Three import-ready n8n workflows covering German/EU B2B KYB, E-Invoicing (`01.01.2027` mandate), and weekly compliance monitoring.

## Workflows
1. `01-dach-kyb-impressum-vat-domain.json` — Manual Trigger → DACH Impressum (§ 5 DDG) + EU VIES VAT/GLEIF LEI + SPF/DMARC/TLS/RDAP → normalized KYB JSON.
2. `02-xrechnung-zugferd-invoice-gate.json` — Webhook (incoming XML) → XRechnung 3.0.2 / ZUGFeRD 2.3 validation → PASS/FAIL routing (optional bulk Apify node disabled by default).
3. `03-weekly-bfsg-nis2-gdpr-monitor.json` — Weekly Schedule → WCAG 2.2 AA/BFSG + NIS2/DORA KYB + GDPR cookies/fonts → consolidated digest.

## Dependencies & Setup
- Community node: [`n8n-nodes-liebreich`](https://github.com/Liebreich-Software/n8n-nodes-liebreich) (MIT).
- Optional Apify Store actors (`$0` start fee, pay-per-event, per-node USD budget caps): configure `APIFY_TOKEN` via n8n Credentials or `$env.APIFY_TOKEN` (no hardcoded secrets).
- Live docs & free web tools: https://liebreichsoftware.com/integrations.html
