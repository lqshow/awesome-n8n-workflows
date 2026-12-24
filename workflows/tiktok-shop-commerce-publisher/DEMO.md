# API Demo & Local JSON Verification

This document summarizes the HTTP request flow executed by the included n8n workflows against `https://api.ailingtu.com` (OpenAPI 3.1 `v1.14.0`, full spec at `https://ailingtu.com/openapi.json`). Every payload below has been validated against the OpenAPI v1.14.0 schema.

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

## 2. Example Request Sequence (OpenAPI v1.14.0 Verified)

### Step A — Presigned Upload for Video or 1–15 Carousel Photos

```bash
# 1. Request presigned upload URL (required: fileName, contentType, size, hash)
curl -X POST "https://api.ailingtu.com/openapi/file/presign" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "fileName": "sku-slide-1.jpg",
    "contentType": "image/jpeg",
    "size": 412800,
    "hash": "<FILE_MD5_OR_SHA256_HEX>"
  }'

# 2. If isNew=true, HTTP PUT raw file bytes to returned uploadUrl
#    with matching Content-Type and WITHOUT the x-api-key header.

# 3. If isNew=true, confirm upload
curl -X POST "https://api.ailingtu.com/openapi/file/confirm" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "fileId": "<FILE_ID>"
  }'
```

### Step B — Add Product SKUs to Creator Showcase (1–20 SKUs)

```bash
curl -X POST "https://api.ailingtu.com/openapi/tiktokshop/creatorAccount/product/addToShowcase" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "creatorId": "<CREATOR_ID>",
    "addType": "PRODUCT_ID",
    "productIds": ["1729485012345678901"]
  }'
```

> Always inspect `data.errors[]` even when `code=0`, as partial per-SKU failures (e.g., out-of-stock or region mismatch) are returned inside `data.errors`.

### Step C — Create a Scheduled TikTok Shop Video or 1–15 Photo Carousel Task

```bash
# Shoppable Video (platform=TIKTOK_SHOP, mediaType=VIDEO)
curl -X POST "https://api.ailingtu.com/openapi/creatorPost/create" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "businessId": "<UPLOADED_VIDEO_FILE_ID>",
    "businessType": "FILE",
    "creatorId": "<CREATOR_ID>",
    "title": "15-second hands-on product review",
    "platform": "TIKTOK_SHOP",
    "mediaType": "VIDEO",
    "scheduledAt": 1798322400000,
    "scheduledTz": "America/New_York",
    "tiktokShop": {
      "preCheck": false,
      "productInfo": {
        "productId": "1729485012345678901",
        "title": "Portable Mini Blender",
        "source": "SHOWCASE"
      }
    }
  }'

# Shoppable 1–15 Photo Carousel (platform=TIKTOK_SHOP, mediaType=PHOTO)
curl -X POST "https://api.ailingtu.com/openapi/creatorPost/create" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "businessId": "<IMAGE_FILE_ID_1>",
    "businessType": "FILE",
    "creatorId": "<CREATOR_ID>",
    "title": "5 reasons buyers love this gadget",
    "platform": "TIKTOK_SHOP",
    "mediaType": "PHOTO",
    "scheduledAt": 1798322400000,
    "scheduledTz": "America/Sao_Paulo",
    "tiktokShopPhoto": {
      "postType": "MULTI_PHOTO_ONE_ANCHOR",
      "businessIds": ["<IMAGE_FILE_ID_1>", "<IMAGE_FILE_ID_2>", "<IMAGE_FILE_ID_3>"],
      "productLinks": [
        {
          "productId": "1729485012345678901",
          "title": "Portable Mini Blender",
          "source": "SHOWCASE"
        }
      ]
    }
  }'
```

### Step D (Optional) — Immediately Publish an Existing Commerce Video Task

`POST /openapi/creatorPost/submit` is **not** required for regular scheduled tasks created with `scheduledAt`. Call it only when you want to publish an existing commerce video task immediately:

```bash
curl -X POST "https://api.ailingtu.com/openapi/creatorPost/submit" \
  -H "x-api-key: $LINGTU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "postId": "<POST_ID>"
  }'
```

### Step E — List Comments & Safely Verify Replies on Timeout

```bash
# List comments (required: creatorId, videoId; page size param is maxCount 1–30)
curl -G "https://api.ailingtu.com/openapi/tiktok/comment/pageList" \
  -H "x-api-key: $LINGTU_API_KEY" \
  --data-urlencode "creatorId=<CREATOR_ID>" \
  --data-urlencode "videoId=<VIDEO_ID>" \
  --data-urlencode "maxCount=30" \
  --data-urlencode "includeReplies=true"

# Verify full reply thread after any timeout before retrying reply/create
curl -G "https://api.ailingtu.com/openapi/tiktok/comment/replyPageList" \
  -H "x-api-key: $LINGTU_API_KEY" \
  --data-urlencode "creatorId=<CREATOR_ID>" \
  --data-urlencode "videoId=<VIDEO_ID>" \
  --data-urlencode "commentId=<COMMENT_ID>"
```

Full field schemas, error codes, and multilingual documentation (EN / PT-BR / ZH) are published at [https://ailingtu.com/en/openapi](https://ailingtu.com/en/openapi).
