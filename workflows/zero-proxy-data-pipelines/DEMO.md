# Live `curl` Verification & Captured JSON Outputs

All 4 workflows were validated via `node scripts/validate-workflows.mjs --live-test` (strict-mode Code v2 `$input.all()` execution + live HTTP `201 Created` runs on `2026-12-06`).

## 1. Unified iOS & Google Play 1–2★ Churn Reviews (`02_app_store_1star_churn_alerts.json`)

```bash
curl -s -X POST \
  "https://api.apify.com/v2/acts/spleylabs~app-store-review-intel/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "store": "both",
    "appQuery": "Spotify",
    "countries": ["us"],
    "maxReviewsPerStore": 15,
    "minRating": 1,
    "maxRating": 2,
    "generateIntelligenceReport": true
  }'
```

Sample live item:

```json
{
  "reviewId": "ios:14871891493",
  "store": "apple_app_store",
  "appId": "324684580",
  "appName": "Spotify: Music and Podcasts",
  "country": "us",
  "rating": 1,
  "title": "Extremely Greedy Company",
  "sentiment": "negative",
  "sentimentScore": -0.533,
  "topics": ["billing_subscription", "ads_paywall"],
  "isBugReport": false
}
```

## 2. Shopify Competitor Price & Discount Monitor (`01_shopify_competitor_price_monitor.json`)

```bash
curl -s -X POST \
  "https://api.apify.com/v2/acts/spleylabs~shopify-catalog-intel/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "storeUrls": ["https://www.allbirds.com"],
    "maxProductsPerStore": 25,
    "onlyInStock": true,
    "detectStoreIntelligence": true
  }'
```

Sample live discounted item:

```json
{
  "storeDomain": "allbirds.com",
  "productId": "7205161173072",
  "title": "Women's Tree Breezer - Warm Camel (Dark Anthracite Sole)",
  "priceMin": 84,
  "compareAtPriceMax": 105,
  "maxDiscountPct": 20,
  "inStock": true,
  "productUrl": "https://allbirds.com/products/womens-tree-breezer-warm-camel-dark"
}
```

## 3. Direct ATS Tech Jobs (`03_remote_tech_jobs_ats_tracker.json`)

```bash
curl -s -X POST \
  "https://api.apify.com/v2/acts/spleylabs~remote-tech-jobs-api/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "sources": ["greenhouse", "ashby"],
    "greenhouseBoards": ["anthropic", "stripe"],
    "ashbyBoards": ["linear"],
    "keywords": ["engineer"],
    "maxJobs": 25
  }'
```

Sample live item:

```json
{
  "id": "gh:stripe:8414532",
  "title": "Infrastructure Engineer, Workflow Engine",
  "company": "Stripe",
  "source": "greenhouse",
  "salaryMinUsd": 156800,
  "salaryMaxUsd": 235200,
  "salaryRaw": "$156,800 - $235,200",
  "techStack": ["Python", "Java"],
  "applyUrl": "https://stripe.com/jobs/search?gh_jid=8414532"
}
```
