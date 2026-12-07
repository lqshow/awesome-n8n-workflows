# StructMint B2B Automation Pack (Built-in n8n Nodes)

A bundle of 5 self-contained, built-in-node **n8n** workflows (zero third-party n8n community node installation required) covering Google Sheets dataset upsert/429 backoff sync, hybrid scanned PDF OCR to Markdown/RAG chunks, batch 2x/4x AI image upscaling, weekly PageSpeed & Core Web Vitals regression alerts, and structured PDF table change monitoring.

## Included Workflows

| # | File | Trigger | Purpose | Spend Guard (`maxTotalChargeUsd`) |
|---|---|---|---|---|
| 09 | [`09-pdf-structured-tables-change-watch.json`](./09-pdf-structured-tables-change-watch.json) | Schedule | Extracts PDF tables & RAG chunks, filters only changed rows via Watch Mode, and triggers downstream alerts. | Set in Actor URL |
| 13 | [`13-google-sheets-dataset-upsert-sync.json`](./13-google-sheets-dataset-upsert-sync.json) | Every 6 hours | Syncs Apify Datasets to Google Sheets with `upsert` by `primaryKeyColumn`, nested JSON flattening, and automatic 429 retry backoff. | `$0.10` |
| 14 | [`14-scanned-pdf-ocr-markdown-extract.json`](./14-scanned-pdf-ocr-markdown-extract.json) | Manual / Webhook | Runs hybrid PyMuPDF + pre-baked RapidOCR (`autoRotate: true`) to convert scanned PDFs/receipts into clean Markdown & RAG chunks. | `$0.10` |
| 15 | [`15-ai-image-upscaler-2x-4x-batch.json`](./15-ai-image-upscaler-2x-4x-batch.json) | Manual | Batch upscales public product images (`2x` / `4x`) using Real-ESRGAN ONNX (`preserveAlpha: true`, WebP/ZIP output). | `$0.10` |
| 16 | [`16-pagespeed-lighthouse-cwv-regression-watch.json`](./16-pagespeed-lighthouse-cwv-regression-watch.json) | Weekly (Mon 08:00) | Audits URLs via local Google Lighthouse & Core Web Vitals (`LCP`, `CLS`, `TBT`, `Performance`, `SEO`) with Watch Mode regression diffing. | `$0.15` |

## Prerequisites

- Self-hosted or cloud n8n instance supporting built-in `scheduleTrigger`, `manualTrigger`, `set`, `if`, and `httpRequest` (`v4.2`) nodes.
- An Apify API token stored strictly in the n8n environment variable `APIFY_API_TOKEN` (`$env.APIFY_API_TOKEN`) — zero secrets are embedded in any workflow JSON.
- `N8N_BLOCK_ENV_ACCESS_IN_NODE=false` on self-hosted instances if referencing `$env.APIFY_API_TOKEN` inside HTTP Request headers (or replace the Authorization header with an n8n Header Auth credential).

## Setup & Verification

1. Export `APIFY_API_TOKEN=apify_api_...` in your n8n environment.
2. Open **Workflows → Import from File** and import any of the 5 `.json` templates.
3. Update the `Set` configuration node placeholders (`spreadsheetUrlOrId`, `sourceDatasetId`, or `urlsText`).
4. Run manually or verify the underlying HTTP contracts using [`DEMO.md`](./DEMO.md).

## Dependencies & Upstream Stack

- **Built-in n8n nodes only:** `scheduleTrigger`, `manualTrigger`, `set`, `httpRequest`, `if`
- **Upstream MIT Kit, MCP Server & Additional 11 Templates:** [stqnbapxao-source/structmint-b2b-automation-kit](https://github.com/stqnbapxao-source/structmint-b2b-automation-kit)
- **Public Evaluation Benchmarks (MIT):** [Core Web Vitals Benchmark](https://huggingface.co/datasets/Structmint/ai-devtools-core-web-vitals-2026) · [Scanned PDF & Receipt OCR Benchmark](https://huggingface.co/datasets/Structmint/scanned-pdf-and-receipt-ocr-benchmark)
