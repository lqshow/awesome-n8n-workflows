# Invoice due-soon reminders for n8n (Cashflow Chaser starter)

Send one friendly reminder for each open invoice that is due in the next few days, then mark the row so it is not reminded twice.

This is the free starter from [Cashflow Chaser Kit for n8n](https://cashflow-chaser-kit.dodamy-official.workers.dev/?utm_source=awesome-n8n-workflows&utm_medium=github&utm_campaign=cashflow_starter_dec21), a paid pack of 8 workflows for lead intake, quote follow-ups, overdue escalation, receipts, and weekly and monthly reports (US$25 one-time). The workflow here is open source under MIT; the full pack has its own commercial license.

## What it does

Every day at 08:00 (the n8n workflow timezone), the workflow:

1. Reads the `Invoices` tab of your Google Sheet.
2. Picks rows where `Status` is `Open`, `DueAt` is today or up to `dueSoonDays` days ahead (default 3), `ReminderStage` is below 1, and `ClientEmail` looks like an email address.
3. Sends one Gmail message per invoice with the invoice ID, amount, project, due date and your payment instructions.
4. Writes `ReminderStage = 1` and `LastRemindedAt = today` back to the row.

Paid, Void and past-due rows are skipped. Past-due escalation is workflow 04 in the full pack.

## Dependencies

- n8n 2.x with core nodes only: Schedule Trigger, Set, Google Sheets (read and update), Code, Gmail, Sticky Note
- Google OAuth2 credential with access to your sheet and Gmail
- A Google Sheet with a tab named `Invoices` and these columns:

```
InvoiceID,ClientName,ClientEmail,Project,Amount,Currency,IssuedAt,DueAt,Status,ReminderStage,LastRemindedAt,PaidAt,ReceiptSent,Notes
```

No community nodes, no AI API keys, no paid services.

## Setup

1. Import [03-invoice-due-reminders.n8n.json](03-invoice-due-reminders.n8n.json) into n8n with **Import from File**.
2. Select your Google OAuth2 credential in both Google Sheets nodes and the Gmail node.
3. Open the **Config** node and set `businessName`, `ownerName`, `ownerEmail`, `sheetId`, `currency`, `dueSoonDays` and `paymentInstructions`.
4. Add a test row whose `DueAt` is today or within `dueSoonDays`, with `Status = Open` and `ReminderStage = 0`. Put your own email address in `ClientEmail` for the first run, or disable the Send Reminder step.
5. Run the workflow once by hand and check the row: `ReminderStage` should become 1 and `LastRemindedAt` should hold today's date.
6. Activate the workflow.

Dates can be ISO (`2026-12-23`), `MM/DD/YYYY`, Excel serial numbers or ISO timestamps. `Currency` on the row falls back to the Config `currency`.

## Verification

- `workflow_linter.py` from the starter repository: PASS.
- Imported in n8n 2.50.15 with no errors.
- CLI smoke run with fixture rows in n8n 2.50.15 (Google Sheets read fed fixtures, Gmail and Sheets writes disabled, real Code node and expressions executed): two invoices due soon (INV-2001, INV-2002) reminded, five other rows skipped. PASS.

See [DEMO.md](DEMO.md) for the sample rows and linter output.

## Limits

- It does not create invoices, process payments or write with AI. It works from the rows you enter in the sheet.
- Email goes out from your own Gmail account in your name. You are responsible for the content and for local rules on payment reminders.
- If a run fails after the row update but before the email, reset `ReminderStage` to 0 for that row.
- If a Google credential expires, runs fail until you reconnect it.
- No guarantee of payment or income.

## License

MIT. See `LICENSE`. Copyright 2026 Paper Cove Studio.

n8n is a product of n8n GmbH. Google Sheets and Gmail are products of Google. This is an independent workflow by Paper Cove Studio and is not affiliated with or endorsed by them.
