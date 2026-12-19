# n8n AI Growth Workflows (Lite)

Three MIT-licensed **n8n 1.x** starter workflows designed for indie founders and growth engineers. Every workflow imports **inactive** (`active: false`, `templateCredsSetupCompleted: false`), uses **only built-in n8n nodes**, and runs out of the box without any API keys or paid credentials.

Upstream repository: [Owen7563stu/n8n-ai-growth-workflows-lite](https://github.com/Owen7563stu/n8n-ai-growth-workflows-lite) (MIT License)

## Included Workflows

| # | File | Trigger | Nodes | What It Does |
|---|---|---|---:|---|
| 01 | [`01-hn-buying-intent-radar-lite.json`](./01-hn-buying-intent-radar-lite.json) | Manual + Schedule (12h) | 6 | Polls the public Hacker News Algolia API for buying-intent phrases (`"looking for alternative to"`, `"willing to pay for"`), deduplicates by `objectID`, and scores leads (`0–100`). |
| 02 | [`02-public-pricing-change-watcher-lite.json`](./02-public-pricing-change-watcher-lite.json) | Manual + Schedule (12h) | 7 | Fetches public HTML pricing pages, parses JSON-LD or currency price tokens, computes `%` delta against your baseline `expectedPrice`, and branches via `IF` (`Changed?`). |
| 03 | [`03-b2b-domain-normalizer-qualifier-lite.json`](./03-b2b-domain-normalizer-qualifier-lite.json) | Manual + `POST /webhook/lead-intake-lite` | 6 | Normalizes inbound lead URLs/emails, strips `http(s)://` and `www.`, filters consumer free-mail domains (`gmail.com`, `yahoo.com`, etc.), and gates ICP qualification (`teamSize >= 10` or `0`). |

## Dependencies

- **n8n version**: `1.x` (`executionOrder: "v1"`)
- **Community nodes**: None required (100% built-in nodes: `stickyNote`, `manualTrigger`, `scheduleTrigger`, `webhook`, `httpRequest`, `code`, `if`)
- **API keys / Credentials**: None required for any of the 3 Lite workflows

## Setup Instructions

1. Open your n8n `1.x` workspace (self-hosted or cloud).
2. Create a new workflow, open the top-right menu (`...`), and select **Import from File**.
3. Import any of the `.json` files from this directory.
4. Review the yellow **Setup Note** sticky note on the canvas:
   - **Workflow 01**: Customize the `queries` array in `Query List` to match your product category or competitor names.
   - **Workflow 02**: Update `targets` (`label`, `url`, `expectedPrice`, `thresholdPct`) in `Target Pages` with public pages you want to monitor.
   - **Workflow 03**: Click **Test Workflow** with `Sample Leads`, or activate and send `POST` requests to `/webhook/lead-intake-lite`.
5. Attach your preferred destination node (Slack, Discord, Email, Google Sheets, or CRM) to the output before activating the workflow.

## Demo & Verification

See [`DEMO.md`](./DEMO.md) for JSON validation steps, webhook test commands, and sample outputs.
