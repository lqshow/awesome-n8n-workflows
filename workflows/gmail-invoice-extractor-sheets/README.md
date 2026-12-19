# Gmail Invoice Extractor to Google Sheets (Native Nodes, Any LLM)

Extracts vendor, invoice number, dates, currency, subtotal, tax, total, and category from Gmail invoice emails into Google Sheets using only built-in n8n v1.x nodes.

## Features

- **Provider-agnostic:** Edit `Set Config` to point at OpenAI, OpenRouter, Groq, or local Ollama (`/v1/chat/completions`).
- **Deduplicated writes:** Uses Google Sheets `appendOrUpdate` matched on `email_id` so retried triggers do not duplicate rows.
- **Arithmetic check:** Computes `math_diff = total - (subtotal + tax)` and flags `math_mismatch` when `|math_diff| > 0.02`.
- **Batch-safe parsing:** Uses `$('Gmail Trigger (Invoices)').all()` indexed by item position so multi-email polls do not fail item pairing.
- **Spend and timeout caps:** `max_tokens` and `timeout_ms` live in `Set Config`.

## Dependencies

- Built-in n8n nodes only (`gmailTrigger v1.1`, `set v3.4`, `httpRequest v4.2`, `code v2`, `googleSheets v4.5`).
- Gmail OAuth2 credential, Google Sheets OAuth2 credential, and Generic Header Auth credential (`Authorization: Bearer YOUR_KEY`).

## Setup

1. Create a Google Sheet with an `Invoices` tab and import `01_invoices_tracker_template.csv`.
2. Import `gmail-invoice-extractor-to-sheets.json` into n8n.
3. Update `spreadsheet_id`, `llm_endpoint`, and `llm_model` in `Set Config`.
4. Test with the sample payload in `DEMO.md` before activating.

Upstream MIT repository (with automated tests and browser linter/provider swapper): [talyami/n8n-invoice-extractor](https://github.com/talyami/n8n-invoice-extractor)
