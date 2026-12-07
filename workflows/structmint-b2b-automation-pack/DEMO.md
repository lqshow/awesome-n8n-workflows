# Demo & Reproducible Endpoint Calls

Every workflow in this pack invokes a stateless HTTPS `run-sync-get-dataset-items` endpoint with an explicit `maxTotalChargeUsd` spend cap and `$env.APIFY_API_TOKEN` authentication.

## 1. Workflow 14 — Scanned PDF & Receipt OCR (`14-scanned-pdf-ocr-markdown-extract.json`)

```bash
curl -sS -X POST "https://api.apify.com/v2/actors/structmint~pdf-image-ocr-text-extractor/run-sync-get-dataset-items?maxTotalChargeUsd=0.10" \
  -H "Authorization: Bearer ${APIFY_API_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "urlsText": "https://raw.githubusercontent.com/kamalmosadegh/pdf-slice/main/tests/fixtures/scanned.pdf",
    "ocrMode": "auto",
    "outputFormat": "markdown",
    "autoRotate": true,
    "includeRagChunks": true,
    "maxPagesPerPdf": 25
  }'
```

## 2. Workflow 15 — AI Image Upscaler 2x Batch (`15-ai-image-upscaler-2x-4x-batch.json`)

```bash
curl -sS -X POST "https://api.apify.com/v2/actors/structmint~ai-image-upscaler-2x-4x-batch/run-sync-get-dataset-items?maxTotalChargeUsd=0.10" \
  -H "Authorization: Bearer ${APIFY_API_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "urlsText": "https://raw.githubusercontent.com/stqnbapxao-source/structmint-b2b-automation-kit/main/assets/icons/pdf-structured-tables-watch.png",
    "scale": 2,
    "mode": "neural_onnx",
    "outputFormat": "webp",
    "createZipArchive": true,
    "preserveAlpha": true
  }'
```

## 3. Workflow 16 — PageSpeed & Core Web Vitals Regression Watch (`16-pagespeed-lighthouse-cwv-regression-watch.json`)

```bash
curl -sS -X POST "https://api.apify.com/v2/actors/structmint~pagespeed-lighthouse-cwv-auditor/run-sync-get-dataset-items?maxTotalChargeUsd=0.15" \
  -H "Authorization: Bearer ${APIFY_API_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "urlsText": "https://stqnbapxao-source.github.io/structmint-b2b-automation-kit/",
    "strategy": "mobile",
    "engine": "lighthouse_local",
    "watchMode": true,
    "watchStateKey": "weekly-cwv-prod",
    "exportCsv": true
  }'
```
