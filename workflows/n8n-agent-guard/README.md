# n8n Agent Guard (Free AI-Agent Reliability Pack)

Three drop-in n8n sub-workflows built exclusively with built-in n8n nodes and zero-dependency sandbox-safe JavaScript (`Code` node), solving three common production failure modes in n8n AI Agent pipelines:

| # | File | Solves (`n8n-io/n8n`) | What It Does |
| :--- | :--- | :--- | :--- |
| 01 | [`01-think-tag-json-repair.json`](./01-think-tag-json-repair.json) | `#13149` | Strips `<think>`/`<reasoning>` blocks (including unclosed tags), markdown fences, and trailing commas; validates `requiredKeys` before downstream parsing. |
| 02 | [`02-tool-error-to-agent-wrapper.json`](./02-tool-error-to-agent-wrapper.json) | `#24042` | Uses `continueErrorOutput` on HTTP/tool calls, redacts `Bearer` / `sk-` / `ghp_` secrets from error logs, and classifies 429/5xx vs. 401/403 retryability. |
| 03 | [`03-empty-observation-crosscheck.json`](./03-empty-observation-crosscheck.json) | `#38870` | Detects empty (`""`) or placeholder tool observations in `intermediateSteps`, recovers cached results when present, or emits `retry_or_halt` to block hallucinations. |

## Prerequisites

- Self-hosted or cloud n8n (`executionOrder: "v1"`).
- Built-in nodes only (`executeWorkflowTrigger`, `code`, `if`, `httpRequest`) — no community nodes or `NODE_FUNCTION_ALLOW_BUILTIN` flags required.
- Zero hardcoded credentials (`templateCredsSetupCompleted: false`).

## Quick Setup

1. In n8n, open **Workflows -> Import from File** and import any `.json` file from this folder.
2. Call it from your parent AI Agent workflow via **Execute Sub-workflow** (`n8n-nodes-base.executeWorkflow`), or test the sample payloads in [`DEMO.md`](./DEMO.md).

## Upstream & Full Pack

- Free MIT repository & `node:test` harness: [mheci/n8n-agent-guard](https://github.com/mheci/n8n-agent-guard)
- Optional Pro Cost-Guard Pack (Redis chat-memory compaction + token/loop circuit breaker): [Gumroad](https://killyoursh.gumroad.com/l/n8n-agent-guard)
