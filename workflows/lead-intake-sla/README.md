# Lead Intake + SLA Alerts

Two free n8n workflows built with built-in nodes only. One logs every inbound
webhook inquiry to Google Sheets, the other emails you when a lead sits
unanswered past 5 minutes / 1 hour / 24 hours.

No AI, no paid API, no community nodes. A Google account is the whole
requirement.

## Included Workflows

| # | File | Trigger | Purpose |
|---|------|---------|---------|
| 01 | [`01-lead-intake.json`](./01-lead-intake.json) | `POST /webhook/speed-to-lead` | Tidies the incoming fields and appends one row to a Google Sheet so the inquiry exists somewhere outside your head. |
| 02 | [`02-sla-alerts.json`](./02-sla-alerts.json) | Schedule (every 15 min) | Finds rows with no `sent_at` older than 5 min / 1 h / 24 h and sends one email per level to the owner. |

## How "unanswered" is defined

A row counts as unanswered when `sent_at` is empty **and** `status` is not one
of `sent`, `replied`, `closed`, `lost`. Fill `sent_at` by hand when you reply
and the alerts stop for that row.

## Honest limits

- The 15-minute schedule means an alert can be up to 15 minutes late.
- n8n must be running. If it is off, nothing is logged and nothing alerts.
- It does not dedupe a customer who writes twice.
- The sheet is the source of truth.

## Upstream

Full repo with MIT license and a step-by-step setup guide:
https://github.com/ibraaaahiddi/n8n-lead-intake-sla
