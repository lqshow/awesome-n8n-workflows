# Demo & Verification

All three workflows use built-in n8n `1.x` nodes and require no credentials to test.

## 1. JSON Structure & Secret Hygiene Check

```bash
python3 -c '
import json, pathlib
for p in sorted(pathlib.Path(".").glob("*.json")):
    d = json.loads(p.read_text())
    assert d["active"] is False
    assert d["meta"]["templateCredsSetupCompleted"] is False
    nodes = len(d["nodes"])
    print(f"OK {p.name}: {nodes} nodes")
'
```

Expected output:

```text
OK 01-hn-buying-intent-radar-lite.json: 6 nodes
OK 02-public-pricing-change-watcher-lite.json: 7 nodes
OK 03-b2b-domain-normalizer-qualifier-lite.json: 6 nodes
```

## 2. Workflow 01 — HN Buying-Intent Radar (Lite)

Click **Test Workflow** in n8n to run `Run Once -> Query List -> Fetch HN Algolia -> Score Intent Signals`.

Sample output item:

```json
{
  "source": "hackernews",
  "objectID": "42000001",
  "author": "founder_example",
  "createdAt": "2026-12-19T10:00:00.000Z",
  "intentScore": 45,
  "matchedSignals": ["alternative", "looking for", "pricing"],
  "excerpt": "Looking for alternative to ...",
  "postUrl": "https://news.ycombinator.com/item?id=42000001"
}
```

## 3. Workflow 02 — Public Pricing Watcher (Lite)

Click **Test Workflow** to fetch the default public test target (`books.toscrape.com`, baseline `51.77`, `thresholdPct: 2`):

```json
{
  "label": "Sample Book Store Page",
  "url": "https://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html",
  "detectedPrice": 51.77,
  "expectedPrice": 51.77,
  "deltaPct": 0,
  "changed": false,
  "checkedAt": "2026-12-19T10:00:00.000Z"
}
```

## 4. Workflow 03 — B2B Lead Normalizer & ICP Gate (Lite)

When activated (or during **Test Workflow** using `/webhook-test/lead-intake-lite`), send a `POST` request to `Lead Webhook`:

### Qualified B2B Lead

```bash
curl -sS -X POST "${N8N_BASE_URL:-http://localhost:5678}/webhook/lead-intake-lite" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alex@supabase.com",
    "company": "Supabase",
    "country": "us",
    "teamSize": 120
  }'
```

Expected output (`qualified: true` -> True branch of `Qualified ICP?`):

```json
{
  "email": "alex@supabase.com",
  "domain": "supabase.com",
  "company": "Supabase",
  "country": "US",
  "teamSize": 120,
  "isFreeMail": false,
  "qualified": true,
  "reason": "icp_match"
}
```

### Consumer Free-Mail Lead

```bash
curl -sS -X POST "${N8N_BASE_URL:-http://localhost:5678}/webhook/lead-intake-lite" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student123@gmail.com",
    "company": "",
    "country": "us",
    "teamSize": 1
  }'
```

Expected output (`qualified: false` -> False branch of `Qualified ICP?`):

```json
{
  "email": "student123@gmail.com",
  "domain": "gmail.com",
  "company": "",
  "country": "US",
  "teamSize": 1,
  "isFreeMail": true,
  "qualified": false,
  "reason": "consumer_email"
}
```
