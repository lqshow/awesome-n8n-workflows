# CipherHouse DeFi Pre-Trade Security & Funding/Stock Spread Alerts

Two production n8n workflows using `@apify/n8n-nodes-apify` with explicit Apify hard spend caps (`maxTotalChargeUsd`) and fail-closed error handling:

1. **`token-honeypot-pretrade-gate.json`** — Audits Base, Ethereum, Arbitrum, BSC, Polygon, Optimism, Avalanche, and Solana SPL/Token-2022 tokens for honeypots, swap taxes, freeze authorities, and AMM slippage before trading, alerting Telegram & Slack (`$0.05` hard cap).
2. **`hyperliquid-funding-stock-spread-alert.json`** — Polls 235+ Hyperliquid perpetual funding carry markets and 24/7 Base B20 tokenized stock DEX-vs-Chainlink NAV depeg spreads every 15 minutes with zero-noise Telegram & Discord digests (`$0.10` hard cap).

## Dependencies
- n8n v1+
- Community node: `@apify/n8n-nodes-apify`
- Apify API Token (works on Apify's free $5/mo tier — zero exchange API keys required)
- Telegram Bot API / Slack Bot Token / Discord Webhook URL

## Setup
1. Import either JSON file into n8n (**Workflows -> Import from File**).
2. Attach your Apify API credential and Telegram/Slack/Discord credentials.
3. Click **Execute Workflow** to test; sticky notes on the canvas document spend caps and fail-closed branches.

## Live Actors & Source
- Multichain Token Security Auditor: https://apify.com/cipherhouse/multichain-token-security-audit
- Hyperliquid Funding & Base Stock Spread Monitor: https://apify.com/cipherhouse/hyperliquid-funding-and-stock-spread
- Repository: https://github.com/cipherhouse-hq/cipherhouse-mcp-servers
