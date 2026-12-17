# Live Execution Demo & Expected Outputs

Both workflows execute synchronously via HTTPS JSON (`run-sync-get-dataset-items?clean=true`) using built-in n8n `HTTP Request` nodes (`typeVersion: 4.2`).

## 1. Shopify Flash-Sale Starter (`shopify-flash-sale-starter.n8n.json`)

### Observed Item Payload (`Fetch Shopify Prices & Stock`)

```json
{
  "storeDomain": "tentree.com",
  "productTitle": "TreeFleece Golden Spruce Hoodie",
  "sku": "TT-HOD-4412",
  "price": 57.8,
  "compareAtPrice": 68.0,
  "currency": "USD",
  "discountPct": 15.0,
  "inStock": true,
  "availableVariants": 5,
  "alertFlags": ["DISCOUNT_15PCT_PLUS"],
  "productUrl": "https://www.tentree.com/products/treefleece-golden-spruce-hoodie"
}
```

### Resulting Slack Alert (`If Markdown >= 15%` -> `True`)

```text
Flash Markdown Alert on tentree.com: TreeFleece Golden Spruce Hoodie is now $57.8 USD (-15%, SKU TT-HOD-4412) — https://www.tentree.com/products/treefleece-golden-spruce-hoodie
```

## 2. SEC EDGAR XBRL Filing Starter (`sec-edgar-xbrl-filing-starter.n8n.json`)

### Observed Item Payload (`Fetch SEC EDGAR XBRL Filings`)

```json
{
  "ticker": "NVDA",
  "cik": "0001045810",
  "companyName": "NVIDIA CORP",
  "formType": "10-K",
  "filingDate": "2026-02-26",
  "accessionNumber": "0001045810-26-000021",
  "revenueUsd": 130497000000,
  "netIncomeUsd": 72880000000,
  "filingUrl": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/"
}
```

### Resulting Slack Alert

```text
SEC 10-K Alert [NVDA] filed 2026-02-26 — Accession 0001045810-26-000021 — https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/
```
