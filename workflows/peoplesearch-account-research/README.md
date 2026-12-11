# Target Account Research & Verified Work Emails (Google Sheets)

Every morning, read a `Companies` tab in Google Sheets, find the target decision makers (CEO, founder, head of sales, or any role you specify) at each company with verified work emails via PeopleSearch.im, and append the enriched contacts to a `Contacts` tab.

## Features

- Reads target companies from Google Sheets (domain, LinkedIn URL, or company name)
- Runs plain-English role search per company and unlocks verified work emails only when the role exists
- Appends name, title, company, LinkedIn URL, and verified work email back to a `Contacts` sheet
- Tracks already-processed rows so scheduled runs never double-charge

## Setup

1. Import `account-research-google-sheets.json` into n8n.
2. Connect your Google Sheets credential and select your spreadsheet (with `Companies` and `Contacts` tabs).
3. Set your PeopleSearch.im API key in the HTTP Request / PeopleSearch credential (`Authorization: Bearer <your-key>`). A free account includes 10 starter credits (5 people with verified work emails).
4. Test manually, then enable the schedule trigger.

## Dependencies

- n8n built-in Schedule Trigger, Google Sheets, and HTTP Request / PeopleSearch nodes
- PeopleSearch.im API key (`https://peoplesearch.im/developers/n8n`)

## License

Workflow JSON and documentation are provided under Apache-2.0.
