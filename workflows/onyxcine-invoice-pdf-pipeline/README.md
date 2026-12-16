# Webhook Invoice JSON to Branded PDF Pipeline

An n8n workflow built exclusively with built-in nodes (`webhook`, `code`, `if`, `httpRequest`, `respondToWebhook`) that turns incoming order/invoice JSON payloads into downloadable branded PDFs via the [Onyxcine PDF API](https://onyxcine.com/pdf) without managing Puppeteer or headless Chromium.

## How It Works

```text
POST /webhook/onyxcine-invoice-pdf
        │
        ▼
Parse & Validate Invoice Payload (Code node: invoice number, line items, subtotal/tax/total)
        │
        ▼
IF Valid Payload
   ├── True  ──► POST https://onyxcine.com/api/v1/pdf (httpBearerAuth) ──► Respond with PDF binary (200)
   └── False ──► Respond with validation error JSON (400)
```

## Setup

1. Import [`invoice-pdf-pipeline.json`](./invoice-pdf-pipeline.json) into n8n (`v1.94+`, built-in nodes only).
2. Create a generic **Bearer Auth** credential (`httpBearerAuth`) in n8n using an API key from [Onyxcine PDF](https://onyxcine.com/pdf#api-keys) (50 free monthly renders included).
3. Activate the workflow and send a `POST` request to `/webhook/onyxcine-invoice-pdf`:

```bash
curl -X POST https://your-n8n-instance/webhook/onyxcine-invoice-pdf \
  -H "Content-Type: application/json" \
  -d '{
    "invoiceNumber": "INV-2026-042",
    "customerName": "Acme Studio",
    "customerEmail": "billing@acmestudio.example",
    "currency": "USD",
    "items": [
      { "description": "Monthly Automation Retainer", "quantity": 1, "unitPrice": 250 }
    ]
  }' \
  --output invoice.pdf
```

## Dependencies

- Built-in n8n nodes only (no community nodes required).
- [Onyxcine PDF API](https://onyxcine.com/pdf) Bearer token (`httpBearerAuth`), documented in [THANGHYPER/onyxcine-pdf-mcp](https://github.com/THANGHYPER/onyxcine-pdf-mcp).
