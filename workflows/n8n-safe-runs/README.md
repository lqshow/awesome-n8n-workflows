# n8n Safe Runs

Three workflows for problems that show up once automations run unattended for clients. Source and updates: https://github.com/Art-52Hz/n8n-safe-runs

| File | What it does |
|---|---|
| `01-key-expiry-and-api-check.json` | Daily. Emails 14, 7 and 1 day before an API key or token you listed expires, and once when an API starts refusing your credential (401/403). One email per change. |
| `02-no-duplicates-on-retry.json` | Webhook > **Check run key** > your create steps > **Mark as done**. The key is built from fields you choose and saved only after your steps succeed, so a repeated webhook is skipped but a failed run can still be retried. |
| `03-ai-json-check.json` | Put **Check AI JSON** after any AI node and list required fields and types. Code fences, trailing commas and `"24.50"` instead of `24.5` are repaired and listed; real problems go to a false branch with a retry message for the model. Includes sample replies, so it runs without an AI key. |

![No duplicates on retry](images/02-no-duplicates.png)

## Setup

1. Import the JSON files (Workflows > Import from File).
2. Edit the CONFIG block at the top of each Code node.
3. Workflow 1: pick your SMTP credential in both email nodes and the API credential in **Call API**.
4. Workflow 2: replace **Create the record (replace me)** with your own steps and keep **Mark as done** last.
5. Workflow 3: replace **Sample AI replies** with your AI node.
6. Publish (activate). Run keys and reminders live in workflow static data, which n8n saves only for production runs, not editor test runs.

## Dependencies

- n8n (tested on self-hosted 2.50.11, December 22, 2026). Built-in nodes only, no community nodes.
- An SMTP account for workflow 1. Workflows 2 and 3 need no credentials to try.

## Limits

- n8n does not expose key expiry dates, so you type them once in CONFIG.
- Two identical requests in the same second, before the first run finishes, can both pass workflow 2. For payments, also use the provider's idempotency key.
- Workflow 3 checks field names and types, not whether the content is true.

To find which of your existing workflows need these, paste them into the free [n8n workflow checker](https://github.com/Art-52Hz/n8n-workflow-checker) (runs locally).

Free to use and change on your own and your clients' n8n instances. Please do not resell the files.
