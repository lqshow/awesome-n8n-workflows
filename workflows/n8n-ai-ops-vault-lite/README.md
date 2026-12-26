# n8n AI Ops Vault (Lite — MIT)

Two production-ready, zero-Apify workflows built exclusively with built-in n8n nodes (`Webhook`, `HTTP Request`, `Code`, `IF`, `Respond to Webhook`) and `$env.*` secret parameterization:

1. `01-ai-lead-qualification-router.json` — Normalizes inbound leads, separates corporate vs. free-mail domains, scores BANT intent via any OpenAI-compatible LLM JSON endpoint, alerts Slack on hot leads (`score >= 75`), and responds with structured JSON.
2. `02-webhook-dead-letter-retry-guard.json` — Verifies `X-Webhook-Signature` using timing-safe HMAC-SHA256, derives deterministic `X-Idempotency-Key`, forwards downstream with `continueOnFail`, and fires a Telegram DLQ alert + `202` response on delivery failure.

- **MIT Repo + Zero-Dependency Node.js Validator CLI (`n8n-vault`):** https://github.com/bugkerb/n8n-ai-ops-vault
- **Interactive Browser JSON Validator & Explorer:** https://n8n-ai-ops-vault.pages.dev
