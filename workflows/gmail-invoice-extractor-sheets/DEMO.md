# Dry-Run Demo & Verified Output

Pin the following JSON on the `Gmail Trigger (Invoices)` node to test the workflow without touching a live inbox:

```json
{
  "id": "msg_dryrun_001",
  "subject": "Invoice #INV-2026-4418 from Cloudflare Inc.",
  "from": {
    "text": "billing@cloudflare.com"
  },
  "text": "Cloudflare Inc.\nInvoice Number: INV-2026-4418\nInvoice Date: 2026-12-02\nDue Date: 2026-12-16\nCurrency: USD\nPro Plan Monthly Renewal: $20.00\nSubtotal: $20.00\nTax: $0.00\nTotal Due: $20.00"
}
```

## Verified Output Rows (Clean + Mismatch Batch)

Running `node scripts/test_workflow.mjs` from [talyami/n8n-invoice-extractor](https://github.com/talyami/n8n-invoice-extractor) against a 2-email batch (one clean Cloudflare invoice and one invoice where `subtotal=100, tax=10, total=125`) produces:

| email_id | vendor | subtotal | tax | total | math_mismatch | math_diff | usage_tokens |
|---|---|---|---|---|---|---|---|
| `msg_dryrun_001` | Cloudflare Inc. | 20 | 0 | 20 | `false` | `0` | 198 |
| `msg_mismatch_002` | Vendor Test | 100 | 10 | 125 | `true` | `15` | 210 |

All 17 output keys match `01_invoices_tracker_template.csv` 1:1.
