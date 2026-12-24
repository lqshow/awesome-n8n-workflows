# Offline PDF Redaction Leak & Metadata Gate

A self-hosted n8n workflow using **only built-in n8n nodes** (Webhook, Code, IF, Respond to Webhook) paired with the zero-dependency MIT CLI [`@sophon-llc/sophon-mcp`](https://github.com/Sophon-LLC/sophon-mcp) (`sophon-pdf-audit`) to audit PDFs offline before RAG ingestion or external sharing.

## What It Prevents
- Fake "black-box" PDF redactions where a solid rectangle was drawn over sensitive text without deleting the underlying text stream
- Residual `/Info` (`Author`, `Creator`, `Producer`) and XMP metadata packets
- Multiple `%%EOF` incremental-save revisions that can retain pre-redaction text

## Setup (Zero API Keys, Zero File Upload)
1. Import `workflow.json` into your self-hosted n8n instance (`>= 1.94.1`, Node.js `>= 20`).
2. Set `PDF_AUDIT_ROOT` (default `/data/incoming`) to the directory containing PDFs you want to allow auditing (paths escaping `PDF_AUDIT_ROOT` are rejected).
3. Send a `POST` request to `/webhook/pdf-redaction-audit` with JSON body:
   ```json
   { "path": "contract-redacted.pdf", "fail_on": "high" }
   ```
4. The workflow returns `HTTP 200` (`passed`) or `HTTP 422` (`blocked`) with structured findings so downstream RAG or notification nodes can quarantine risky files.

## Scope & Limitations
Read-only static byte and single-stage `/FlateDecode` audit only. Does not perform OCR or modify PDFs; pair with `mat2`, `qpdf`, or `Dangerzone` to remediate flagged files.
