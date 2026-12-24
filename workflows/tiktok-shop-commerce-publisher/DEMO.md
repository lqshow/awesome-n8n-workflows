# API Demo & Local JSON Verification

This document summarizes the HTTP request flow executed by the included n8n workflows against `https://api.ailingtu.com` (OpenAPI 3.1 `v1.14.0`, full spec at `https://ailingtu.com/openapi.json`).

## 1. Local Workflow Package Verification

All five workflow files in this folder use built-in n8n nodes only and contain zero hardcoded API keys or credentials. You can validate their JSON structure locally:

```bash
python3 -c "
import glob, json
for path in sorted(glob.glob('*.json')):
    data = json.load(open(path))
    assert 'nodes' in data and len(data['nodes']) > 0
    print(f'OK: {path} ({len(data[\"nodes\"])} nodes)')
"
```

## 2. Example Request Sequence (Shoppable Video & Photo Carousel)

### Step A — Upload 1–15 Photos for a Shoppable Carousel

```bash
curl -X POST "https://api.ailingtu.com/openapi/tiktokshop/creatorAccount/photo/upload" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "creatorAccountId": "<CREATOR_ACCOUNT_ID>",
    "imageUrl": "https://cdn.example.com/sku-slide-1.jpg"
  }'
```

### Step B — Add Product SKUs to Creator Showcase (1–20 SKUs)

```bash
curl -X POST "https://api.ailingtu.com/openapi/tiktokshop/creatorAccount/product/addToShowcase" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "creatorAccountId": "<CREATOR_ACCOUNT_ID>",
    "productIds": ["1729485012345678901"]
  }'
```

> Always inspect `data.errors[]` in the response before scheduling posts, as partial per-SKU failures (e.g., out-of-stock or region mismatch) are returned inside `data.errors`.

### Step C — Create and Submit the Scheduled Post

```bash
# 1. Create post draft / schedule
curl -X POST "https://api.ailingtu.com/openapi/creatorPost/create" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "creatorAccountId": "<CREATOR_ACCOUNT_ID>",
    "title": "15-second hands-on product review",
    "productIds": ["1729485012345678901"]
  }'

# 2. Submit created post ID to TikTok Shop queue
curl -X POST "https://api.ailingtu.com/openapi/creatorPost/submit" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "<CREATOR_POST_ID>"
  }'
```

Full field schemas, error codes, and multilingual documentation (EN / PT-BR / ZH) are published at [https://ailingtu.com/en/openapi](https://ailingtu.com/en/openapi).
