# Demo — Email Triage Lite

![Workflow diagram](architecture.png)

## Example input

The included `sample-inbox-emails.csv` contains 11 fictional emails. It is already embedded in the workflow configuration.

## Expected output

| Message | Category | Priority | Result |
|---|---|---|---|
| Duplicate invoice charge | billing | normal | TRIAGED |
| URGENT: dashboard outage | technical_support | urgent | URGENT_REVIEW |
| Complaint about onboarding | complaint | high | HIGH_PRIORITY_REVIEW |
| Limited offer | spam | low | SPAM_SUSPECTED |
| Duplicate message ID | — | — | DATA_ISSUE |

Overall status: `TRIAGE_ACTION_REQUIRED`. Nine emails are triaged and two rows are data issues.

## Dependencies

- n8n 2.50.15 (tested version); core nodes only
- Google Sheets OAuth2
- Gmail OAuth2
