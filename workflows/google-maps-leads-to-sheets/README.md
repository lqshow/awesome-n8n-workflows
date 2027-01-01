# Google Maps leads with e-mails to Google Sheets

Every Monday, find businesses of a type in a city on Google Maps, read the official e-mail and social profiles from each company's own website, and add only the new companies that have an e-mail to a Google Sheet.

![Flow: Schedule → Google Maps Scraper with Emails → Google Sheets](flow.png)

Workflow: [google-maps-leads-to-sheets.n8n.json](google-maps-leads-to-sheets.n8n.json) – five nodes: a setup note, **Schedule** (Monday 07:00), **Run Google Maps Scraper with Emails** (Apify node), **Pick columns** (Set) and **Append to Google Sheets**. Last tested end to end in n8n on 2026-12-30.

## Dependencies

- n8n 1.x or later (self-hosted or n8n Cloud)
- The Apify node `@apify/n8n-nodes-apify` (a verified community node on n8n Cloud) and an Apify account – a free account is enough to start
- The Apify Actor [Google Maps Scraper with Emails](https://apify.com/datarelay/google-maps-api) (`datarelay/google-maps-api`), priced per result
- A Google Sheets credential

## Setup

1. Install the **Apify** node (Settings → Community nodes → `@apify/n8n-nodes-apify`; on n8n Cloud search “Apify” in the nodes panel).
2. Import `google-maps-leads-to-sheets.n8n.json` (_Import from File_, or paste its content on the canvas).
3. In **Run Google Maps Scraper with Emails** create an Apify credential with your API token (Apify Console → Settings → API & Integrations).
4. In **Append to Google Sheets** connect Google Sheets and paste your spreadsheet URL. Header row: Name, E-mail, All e-mails, Phone, Website, Social profiles, Address, Rating, Reviews, Google Maps, First seen.
5. Change the Actor input in **Run Google Maps Scraper with Emails** to your own business type and city, then activate the workflow.

Actor input used by the workflow:

```json
{
    "searchQueries": ["plumber"],
    "location": "Manchester, UK",
    "maxPlaces": 100,
    "includeContacts": true,
    "onlyWithEmail": true,
    "monitorName": "integration-plumber-leads",
    "syncMode": "newOnly"
}
```

`monitorName` with `syncMode: newOnly` makes each weekly run return only companies that were not delivered before, so the sheet gets no duplicates.

## Output

One row per new company: name, e-mail, all e-mails found, phone, website, social profiles, address, rating, review count, Google Maps link and the date it was first seen.

## Cost

About $0.21 per run for 100 new companies with an e-mail (places without one are left out and not charged), capped at $0.50 by _Maximum Cost per Run_ in the Apify node.

Also available as a Make blueprint and Zapier steps: https://datarelay.tools/integrations/google-maps-leads-with-emails/

Disclosure: submitted by the maintainer of the Apify Actor (DataRelay).
