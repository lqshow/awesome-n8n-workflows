# Verification & Environment Test

```bash
# Validate JSON structure cleanly
node -e 'const wf = JSON.parse(require("fs").readFileSync("daily_sec_formd_and_us_permits.json", "utf8")); console.log(wf.name, wf.nodes.length);'

# Optional Apify Actor HTTP smoke test (uses your own APIFY_TOKEN)
curl -s -X POST "https://api.apify.com/v2/acts/intellifin-data~sec-form-d-kyb-mcp/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"maxItems": 3}'
```
