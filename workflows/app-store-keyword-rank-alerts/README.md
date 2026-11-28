# App Store Keyword Rank Alerts

Track App Store keyword ranks every day and get a Slack alert when a rank changes.

**Who it's for:** iOS developers, ASO consultants and app marketers who want a self-hosted rank tracker for their own and competitors' apps.

![Workflow overview](./overview.png)

## How it works
1. Every morning the workflow runs the App Store Keyword Rank Tracker on Apify for your keywords, countries and app IDs. It reads Apple's public App Store search.
2. Each keyword + country + app becomes one row: today's rank (empty if not ranked), a 0-100 competition score and the #1 app.
3. It compares each rank with the last one saved in an n8n Data Table and saves today's ranks.
4. It sends one Slack message with every rank that moved. Nothing is sent when no rank changed.

## Setup
1. Import `workflow.json` into n8n.
2. Install the verified community node `@apify/n8n-nodes-apify` (tested with 0.9.1 on n8n 2.47) and create an Apify credential (API token or OAuth).
3. Create a Data Table named `app_store_ranks` with columns `date`, `keyword`, `country`, `appId`, `appName`, `topApp` (strings) and `rank`, `competition` (numbers). Select it in **Get saved ranks** and **Save today's ranks**.
4. Add a Slack credential (a Slack app with the `chat:write` scope) and set a channel in **Send alert to Slack**. You can swap Slack for email, Telegram or Discord.
5. Edit **Your settings**: App Store app IDs (the number after `id` in the app's URL), keywords and 2-letter country codes, comma-separated.
6. Run once by hand to save the first ranks, then activate.

## Limits
- Apple doesn't publish search volume; the competition score is based on the top 10 apps' ratings and names.
- The first run only saves ranks (there is nothing to compare yet).

## Dependencies
- n8n with Data Tables (built-in nodes: Schedule Trigger, Set, Code, Data Table, Slack)
- `@apify/n8n-nodes-apify`
- An Apify account. The tool it runs, [App Store Keyword Rank Tracker](https://apify.com/volutiontech/app-store-keyword-rank-tracker), is pay per result; the price is on its Apify page.
- A Slack workspace

## More
- The free, manual ways to check keyword ranks: https://volutiontechnology.com/apps/guides/track-app-store-keyword-rankings/
- The same workflow in the n8n template library: https://n8n.io/workflows/23554

Disclosure: made by Volution Technology, which also makes the Apify tool this workflow runs. Written with AI assistance.
