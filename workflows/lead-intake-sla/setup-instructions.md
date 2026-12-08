# Setup (about 15 minutes)

1. Import `01-lead-intake.json` and `02-sla-alerts.json` in n8n
   (Projects / Workflows → Import from file or URL).
2. Create a Google Sheet with this header row:

   ```
   lead_id | received_at | name | email | phone | message | status | sent_at | source
   ```

3. In each `Google Sheets` node, choose your own spreadsheet and map the
   columns to the header above. Create the Google Sheets credential once and
   reuse it in both workflows.
4. In `02-sla-alerts.json`, set the `Email` node to your own SMTP/Gmail
   credential and set the recipient address to yourself.
5. Activate both workflows.
6. Send a test request to the webhook URL of workflow 01:

   ```bash
   curl -X POST https://<your-n8n>/webhook/speed-to-lead \
     -H 'Content-Type: application/json' \
     -d '{"name":"Test Lead","email":"test@example.com","phone":"","message":"hello","source":"contact-form"}'
   ```

7. Confirm a row appears in the sheet, then wait ~15 minutes with `sent_at`
   empty and confirm you receive the 5-minute SLA email.

## Verifying the alerts stop

Set `sent_at` on the test row to any timestamp (or set `status` to `replied`)
and confirm no further emails arrive for that row.
