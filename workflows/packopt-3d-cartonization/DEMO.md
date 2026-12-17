# Verified Live Demo (`curl` -> PackOpt API)

## 1. Trigger Your Imported n8n Webhook

```bash
curl -sS -X POST "http://localhost:5678/webhook/packopt-order" \
  -H "Content-Type: application/json" \
  -d '{
    "region": "us",
    "order": {
      "order_id": "N8N-DEMO-1",
      "zone": 5,
      "current_carton_code": "US-181412",
      "items": [
        {"sku": "MUG-01", "name": "Ceramic Mug", "length_mm": 115, "width_mm": 115, "height_mm": 110, "weight_g": 430, "quantity": 2},
        {"sku": "COFFEE-1LB", "name": "Coffee Bag", "length_mm": 220, "width_mm": 130, "height_mm": 85, "weight_g": 480, "quantity": 1}
      ]
    }
  }'
```

## 2. Verified Upstream Output (`POST https://packopt.xyz/api/v1/pack`)

Tested live against `https://packopt.xyz/api/v1/pack` (zero credentials):

```json
{
  "status": "PPWR_VOID_WARNING",
  "optimal_cartons": ["US-100809"],
  "net_savings_usd": 0.5,
  "net_savings_pct": 4.5,
  "ppwr_compliant": false,
  "ppwr_max_empty_space_pct": 51.6,
  "solver_time_us": 101
}
```

For AI agent workflows using n8n's **MCP Client Tool** node, connect directly to the unauthenticated Streamable HTTP MCP server at `https://packopt.xyz/mcp` (8 read-only tools: `pack_order`, `audit_order_batch`, `compare_carrier_dim`, `optimize_box_fleet`, `lookup_sku_dimensions`, `calculate_pallet_tihi`, `audit_ppwr_compliance`, `pack_mixed_pallet`).
