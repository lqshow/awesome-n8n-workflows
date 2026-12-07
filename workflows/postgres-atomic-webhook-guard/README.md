# Postgres Atomic Webhook Idempotency Guard (n8n Starter)

A minimal, 7-node self-hosted n8n workflow that eliminates duplicate order/record writes when Stripe, Shopify, or CRM webhooks retry or arrive concurrently.

## Why Lookup-Then-Insert Fails Under Concurrent Retries
Checking `SELECT` in one node and `INSERT` in another has a classic race condition when two webhook retries land milliseconds apart. This starter uses a single atomic PostgreSQL claim (`INSERT ... ON CONFLICT (event_id) DO NOTHING RETURNING event_id`) so exactly one execution wins and all duplicates return `HTTP 200` immediately.

## Prerequisites
- Self-hosted or Cloud n8n (built-in nodes only: Webhook, Code, Postgres, IF, Respond to Webhook)
- PostgreSQL / Supabase credential configured in n8n

## Setup
1. Create the idempotency claim table in PostgreSQL:
```sql
CREATE TABLE IF NOT EXISTS webhook_idempotency_claims (
  event_id TEXT PRIMARY KEY,
  source TEXT NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```
2. Import [`postgres-atomic-webhook-guard.json`](./postgres-atomic-webhook-guard.json) into n8n and attach your PostgreSQL credential.
3. Activate the workflow and verify duplicate suppression locally with `curl`:
```bash
# First delivery -> {"status":"processed","duplicate":false}
curl -s -X POST http://localhost:5678/webhook/atomic-order-guard \
  -H "Content-Type: application/json" \
  -d '{"id":"evt_demo_001","order_id":"ORD-1047","amount":4900}'

# Duplicate retry -> {"status":"duplicate_ignored","duplicate":true} (HTTP 200)
curl -s -X POST http://localhost:5678/webhook/atomic-order-guard \
  -H "Content-Type: application/json" \
  -d '{"id":"evt_demo_001","order_id":"ORD-1047","amount":4900}'
```

## Free Browser Companion Tools (100% Client-Side, MIT)
- [Webhook Sequence Fixtures](https://github.com/AIToolcast/webhook-sequence-fixtures) ([live browser runner](https://aitoolcast.com/tools/webhook-sequence-fixtures/)) — generate 6 deterministic duplicate, retry, and out-of-order test cases.
- [Webhook HMAC Signature Verifier](https://aitoolcast.com/tools/webhook-hmac-verifier/) — verify Stripe, Shopify, and GitHub raw-body HMAC-SHA256 signatures and export a constant-time n8n Code Node.

## License
MIT License — free to import, modify, and use in personal or client n8n builds.
