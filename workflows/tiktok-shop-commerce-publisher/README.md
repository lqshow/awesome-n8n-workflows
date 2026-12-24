# TikTok Shop Multi-Account Commerce Publishing Workflows for n8n

[LINGTU AI](https://ailingtu.com/en) · [OpenAPI 3.1 Docs](https://ailingtu.com/en/openapi) · [Upstream Repo](https://github.com/JanineZheng/n8n-tiktok-shop-workflows) · [API Demo & Validation](DEMO.md)

Five ready-to-import n8n workflows for automating **TikTok Shop commerce publishing** (shoppable videos and 1–15 image photo carousels with product anchors), **comment reading and auto-replies**, and **affiliate order reporting** across 22 global TikTok Shop markets (US, UK, Brazil, 13 EU countries, Mexico, Japan, and Southeast Asia).

All workflows use **n8n built-in nodes only** (`HTTP Request`, `Code`, `IF`, `Split In Batches`, `Google Sheets`, `Schedule Trigger`, `Manual Trigger`) — no third-party community nodes required.

---

## Included Workflows

| File | What it automates | Verified OpenAPI v1.14.0 Endpoints Used |
| :--- | :--- | :--- |
| [tiktok-shop-bulk-video-workflow.json](tiktok-shop-bulk-video-workflow.json) | Bulk upload MP4 videos via presigned URL, attach shop/showcase products, and create + submit scheduled shoppable video posts | `POST /openapi/file/presign`, `POST /openapi/file/confirm`, `POST /openapi/tiktokshop/creatorAccount/product/addToShowcase`, `POST /openapi/creatorPost/create`, `POST /openapi/creatorPost/submit` |
| [tiktok-shop-photo-carousel-workflow.json](tiktok-shop-photo-carousel-workflow.json) | Upload 1–15 product images and publish shoppable TikTok Shop photo carousels (bypasses video pre-check queue for fast SKU testing) | `POST /openapi/tiktokshop/creatorAccount/photo/upload`, `POST /openapi/creatorPost/create`, `POST /openapi/creatorPost/submit` |
| [ai-tiktok-shop-sheets-publisher-workflow.json](ai-tiktok-shop-sheets-publisher-workflow.json) | Google Sheets → AI caption & compliance check → multi-account TikTok Shop video/photo publishing with status write-back | `POST /openapi/file/presign`, `POST /openapi/creatorPost/create`, `POST /openapi/creatorPost/submit`, `POST /openapi/creatorPost/detail` |
| [tiktok-comment-auto-reply-workflow.json](tiktok-comment-auto-reply-workflow.json) | Poll TikTok Business Account video comments with cursor pagination, auto-reply to buyer intent questions, and moderate spam | `GET /openapi/tiktok/comment/pageList`, `POST /openapi/tiktok/comment/reply/create`, `POST /openapi/tiktok/comment/like`, `POST /openapi/tiktok/comment/hide` |
| [tiktok-shop-affiliate-data-pipeline-workflow.json](tiktok-shop-affiliate-data-pipeline-workflow.json) | Scheduled extraction of TikTok Shop affiliate orders and creator publishing performance into downstream BI/Sheets | `POST /openapi/tiktokshop/creatorAccount/affiliateOrders/search`, `POST /openapi/creatorPost/pageList` |

---

## Dependencies & Requirements

- **n8n**: `1.94.1+` (self-hosted or n8n Cloud, built-in nodes only).
- **API Account**: Requires a [LINGTU AI](https://ailingtu.com/en) account and server-side `x-api-key` header credential. A **Free tier** (`US$0`, up to 3 accounts, 0 publishing credits for videos & 1–15 photo posts) and paid tiers (`Basic` / `Growth` / `Pro` / `Elite`) are available.
- **TikTok Authorization**:
  - Commerce publishing & affiliate data workflows require an official TikTok Shop creator/shop OAuth authorization (`oauthRegion` such as `us_local`, `br_local`, `gb_local`, `pt_local`, etc.).
  - The comment auto-reply workflow specifically requires `authSource = TIKTOK_BUSINESS_ACCOUNT_API` via `GET /openapi/tiktok/creatorAccount/authorizeUrl`.
- **Optional (Sheets + AI workflow only)**: Google Sheets OAuth2 credential and an OpenAI-compatible LLM credential inside n8n.

---

## Quick Setup

1. **Import a workflow** in n8n via **Workflows → Import from File** using any `.json` file in this directory.
2. **Create a Header Auth credential** in n8n:
   - **Name**: `x-api-key`
   - **Value**: your API key from LINGTU AI (keep it in n8n credentials / environment variables, never hardcoded in workflow exports).
3. **Configure target inputs**:
   - Set `creatorAccountId`, target `productIds`, media URLs/files, and IANA timezone (`America/New_York`, `America/Sao_Paulo`, `Europe/Lisbon`, etc.) in the initial input/Config node.
   - Review the **exact request/response schemas** in the [OpenAPI 3.1 documentation](https://ailingtu.com/en/openapi) (available in English, Portuguese, and Chinese, plus machine-readable `/openapi.json`).
4. **Run manually first** (`Execute Workflow`) on a single test account and inspect `data.errors[]` (for partial showcase failures in `addToShowcase`) before activating the Schedule Trigger.

---

## Engineering Notes

- **Two-step publish contract**: `POST /openapi/creatorPost/create` creates a draft/scheduled record and `POST /openapi/creatorPost/submit` submits it to TikTok Shop's official queue. Keeping these distinct makes retries and audit logging deterministic.
- **Integer price/rate scaling**: Product selection APIs use scaled integers (`*100` for prices in `listBySelection`, `*10000` for commission rates in `listOpenCollaborationProducts`).
- **Showcase prerequisite**: Always add SKUs via `addToShowcase` (1–20 SKUs per call) and check `data.errors[]` before attaching `productIds` to a post.
- **Additional guides**: See the [n8n TikTok Shop Automation Blueprint](https://ailingtu.com/en/guides/n8n-tiktok-shop-automation-blueprint) and [Portuguese (BR) Photo Posts Playbook](https://ailingtu.com/pt/guides/tiktok-shop-photo-posts-testing-playbook).

---

## License

The n8n workflow JSON files and documentation in this directory are licensed under the [MIT License](LICENSE). Use of the hosted LINGTU AI API and TikTok Shop OAuth remains subject to their respective service terms.
