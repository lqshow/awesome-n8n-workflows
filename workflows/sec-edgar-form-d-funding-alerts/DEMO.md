# Demo & Sample Verification — SEC EDGAR Form D Startup Funding Alerts

## 1. Sample Request Sent to Apify Actor (`neyugn/sec-edgar-form-d-mcp`)

The `Build 7-Day Window` Code node computes a rolling 7-day UTC filing window automatically and posts:

```json
{
  "mode": "batch",
  "startDate": "2026-12-09",
  "endDate": "2026-12-16",
  "maxResults": 25,
  "excludePooledFunds": true
}
```

## 2. Sample Parsed Filing Returned by Apify (Zero-Proxy Official `sec.gov` XML)

```json
{
  "accessionNumber": "0001999999-26-000001",
  "fileDate": "2026-12-16",
  "entityName": "Veloce AI Labs Inc.",
  "industryGroup": "Other Technology",
  "isPooledInvestmentFund": false,
  "totalAmountSoldUsd": 2500000,
  "totalOfferingAmountUsd": 3000000,
  "totalInvestors": 14,
  "city": "SAN FRANCISCO",
  "state": "CA",
  "relatedPersons": [
    { "name": "Linh Tran", "relationships": ["Executive Officer", "Director"] }
  ],
  "xmlUrl": "https://www.sec.gov/Archives/edgar/data/1999999/000199999926000001/primary_doc.xml"
}
```

## 3. Deduplicated Google Sheets Row (`FundingFeed`, Upsert Key: `accessionNumber`)

```json
{
  "accessionNumber": "0001999999-26-000001",
  "fileDate": "2026-12-16",
  "entityName": "Veloce AI Labs Inc.",
  "industryGroup": "Other Technology",
  "totalAmountSoldUsd": 2500000,
  "totalOfferingAmountUsd": 3000000,
  "totalInvestors": 14,
  "location": "SAN FRANCISCO, CA",
  "leadExecutives": "Linh Tran",
  "xmlUrl": "https://www.sec.gov/Archives/edgar/data/1999999/000199999926000001/primary_doc.xml"
}
```

## 4. Sample Slack / Telegram Deal-Flow Alert

```text
New US Startup Form D Filing (2026-12-16)
Company: Veloce AI Labs Inc. (Other Technology)
Raised: $2,500,000 sold / $3,000,000 offering (14 investors)
Location: SAN FRANCISCO, CA
Executives: Linh Tran
SEC XML: https://www.sec.gov/Archives/edgar/data/1999999/000199999926000001/primary_doc.xml
```
