# PackOpt 3D Cartonization & EU PPWR Art. 24 Void Check

A self-hosted **n8n** workflow built exclusively with built-in n8n nodes (`Webhook`, `HTTP Request`, `Set`, `IF`, `Respond to Webhook`) that solves multi-SKU 3D box packing, compares US/EU carrier dimensional-weight costs, and branches on the **EU PPWR Article 24 `<=50%` empty-space compliance ceiling**.

## What It Does

1. **Order Webhook (`POST /webhook/packopt-order`):** Accepts an e-commerce or WMS order payload (`order_id`, `zone`, `current_carton_code`, `items` in mm/g).
2. **PackOpt 3D Pack API (`POST https://packopt.xyz/api/v1/pack`):** Calls the deterministic pure-Rust 3D bin-packing and carrier DIM-weight engine (free public tier works with zero credentials; optional `Authorization: Bearer <PACKOPT_API_KEY>` header for higher production quotas).
3. **Format Cartonization Summary:** Extracts `optimal_cartons`, `net_savings_usd`, `net_savings_pct`, `ppwr_compliant`, `ppwr_max_empty_space_pct`, `solver_time_us`, and `recommendation_summary`.
4. **EU PPWR Art. 24 Branch (`<=50%` empty space):** Routes compliant orders to `Respond Compliant` and oversized cartons (`>50%` void) to `Respond Void Warning`, where you can attach Slack, Email, or ERP alert nodes.

## Setup (Zero External Dependencies)

1. In n8n, open **Workflows -> Import from File** and select `packopt-3d-cartonization-workflow.json`.
2. Activate the workflow (no credentials or community nodes required for smoke testing).
3. Send a sample order to your webhook URL — see [`DEMO.md`](./DEMO.md) for live `curl` commands and verified JSON output.

## Dependencies & Licensing

- **n8n nodes:** Built-in only (`n8n-nodes-base.webhook`, `n8n-nodes-base.httpRequest`, `n8n-nodes-base.set`, `n8n-nodes-base.if`, `n8n-nodes-base.respondToWebhook`).
- **API:** [PackOpt REST API](https://packopt.xyz/openapi.json) (`https://packopt.xyz/api/v1/pack`, free public smoke-test tier + paid API/OEM tiers at [packopt.xyz/pricing](https://packopt.xyz/pricing)).
- **Upstream starter repository (MIT):** [bittee/packopt-api-examples](https://github.com/bittee/packopt-api-examples).
