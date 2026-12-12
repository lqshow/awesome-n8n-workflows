# Demo Payloads & Expected Outputs

Each workflow runs 100% pure JavaScript inside n8n `Code` nodes with zero external API keys required for `01` and `03`.

## 1. `01-think-tag-json-repair.json`

**Input Item:**

```json
{
  "text": "<think>Analyzing user request...\n```json\n{\"status\": \"ok\", \"items\": [1, 2,],}\n```",
  "requiredKeys": ["status", "items"]
}
```

**Expected Output:**

```json
{
  "ok": true,
  "parsed": { "status": "ok", "items": [1, 2] },
  "strippedThink": true
}
```

## 2. `02-tool-error-to-agent-wrapper.json`

**Error Branch Input (e.g. HTTP 429 with leaked header in message):**

```json
{
  "statusCode": 429,
  "message": "Rate limited with Authorization: Bearer sk-secret-token-123",
  "headers": { "retry-after": "2" }
}
```

**Expected Output:**

```json
{
  "ok": false,
  "retryable": true,
  "category": "rate_limit",
  "retryAfterMs": 2000,
  "message": "Rate limited with Authorization: Bearer [REDACTED]"
}
```

## 3. `03-empty-observation-crosscheck.json`

**Input Item:**

```json
{
  "intermediateSteps": [
    {
      "action": { "tool": "search_docs", "toolInput": "x402" },
      "observation": ""
    }
  ],
  "cachedResults": {}
}
```

**Expected Output:**

```json
{
  "ok": false,
  "directive": "retry_or_halt",
  "emptyCount": 1
}
```
