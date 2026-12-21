# Demo and verification

## Offline linter

The starter repository includes `tools/workflow_linter.py`:

```bash
$ python3 tools/workflow_linter.py workflows/03-invoice-due-reminders.json
PASS workflows/03-invoice-due-reminders.json  (03 Invoice due-soon reminders)

1 file(s) checked, 0 failed
```

## Sample rows

| InvoiceID | ClientName | ClientEmail | Project | Amount | Currency | DueAt | Status | ReminderStage |
|---|---|---|---|---:|---|---|---|---:|
| INV-2001 | Nora Hall | nora@brightbakery.com | Bakery brand site | 1200 | USD | 2026-12-23 | Open | 0 |
| INV-2002 | Omar Diaz | omar@diazlaw.com | Booking automation | 1900 | USD | 2026-12-21 | Open | 0 |
| INV-2003 | Priya Nair | priya@nairclinic.com | Clinic website | 800 | USD | 2026-12-13 | Open | 2 |
| INV-2004 | Sam Bell | sam@bellco.com | Landing page | 600 | USD | 2026-12-06 | Open | 3 |
| INV-2005 | Ray Fox | ray@foxmedia.com | Video pack | 900 | USD | 2026-12-01 | Paid | 4 |

With the run date at 2026-12-21 and `dueSoonDays = 3`:

- INV-2001 (due in 2 days) is picked and gets stage 1.
- INV-2002 (due today) is picked and gets stage 1.
- INV-2003 and INV-2004 are past due, so they are left for the overdue workflow in the full pack.
- INV-2005 is Paid, so it is skipped.

Email produced for INV-2001:

```
Subject: Friendly reminder: invoice INV-2001 is due on 2026-12-23

Hi Nora,

A quick reminder that invoice INV-2001 for $1,200.00 (Bakery brand site) is due in 2 days, on 2026-12-23.

How to pay:
Bank transfer: Account name / IBAN / reference (edit this in Config)

If the payment is already on its way, thank you and please ignore this note.

Best,
Owner Name
Your Studio
```

## n8n CLI smoke run (release QA)

Built and tested against n8n 2.50.15 Community Edition. The Google Sheets read fed fixture rows, Gmail and Sheets writes were disabled, and the real Code node and expressions ran inside n8n. Workflow 03 scenario: two invoices due soon (INV-2001, INV-2002), five other rows skipped. PASS.
