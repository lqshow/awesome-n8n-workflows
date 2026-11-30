# AI Gmail inbox triage for n8n

Canonical source: [austin-automates/n8n-ai-inbox-triage](https://github.com/austin-automates/n8n-ai-inbox-triage)

A small n8n workflow for a shared small-business inbox. New unread mail is categorized (urgent, sales lead, support, billing, or spam/other), a reply is drafted, and the draft is saved in Gmail — it is **never auto-sent**. Urgent mail, or anything the parser could not read, is posted to Slack `#inbox-urgent`. An optional Airtable row logs the result.

This is a **demo build, not a client result**. All sample data is fictional. Built by Austin Broyles.

![Workflow cover](cover.png)

## Files

- `ai-gmail-inbox-triage.n8n.json` — the n8n export (14 nodes including 4 sticky notes, no secrets)
- `sample-data/emails.json` — 5 fictional emails (one per category), in the shape the Gmail Trigger emits when Simplify is off, plus expected outcomes
- `DEMO.md` — how to run the sample emails and what to expect
- `cover.png` — 1600×1000 canvas screenshot

## Flow

Gmail Trigger (unread mail) → Normalize Email → Inbox Triage Agent (+ OpenAI Chat Model) → Parse & Validate (fallback on bad JSON) → Gmail Create Draft (not sent) → Gmail Mark as Read → Airtable log (optional) → **urgent or parse failed:** Slack `#inbox-urgent`

## Import

n8n → Workflows → ⋯ → **Import from File** → pick `ai-gmail-inbox-triage.n8n.json`. Or CLI: `n8n import:workflow --input=ai-gmail-inbox-triage.n8n.json`.

Tested on n8n 2.49.8 (Cloud or self-hosted).

## Dependencies

Accounts and credentials you attach after import (none are included in the JSON):

1. **Gmail** OAuth2 — on the Gmail Trigger, "Gmail - Create Draft", and "Gmail - Mark as Read" nodes (the same credential can be used on all three). The trigger needs permission to read mail; the other two need permission to create drafts and modify messages. Leave **Simplify** off on the trigger so the body is included.
2. **OpenAI** — on the "OpenAI Chat Model" node (default model `gpt-4o-mini`). You can swap in an Anthropic Chat Model node, but connect it to the agent's model input.
3. **Slack** — a Slack API credential on the Slack node, and an `#inbox-urgent` channel the bot is invited to.
4. **Airtable** (optional) Personal Access Token — scopes `data.records:write` and `schema.bases:read`. Replace `REPLACE_WITH_AIRTABLE_BASE_ID` and `REPLACE_WITH_AIRTABLE_TABLE_ID`. Table text columns: From Name, From Email, Subject, Category, Urgency, Summary, Draft Subject, Message ID, Received At, Status; checkbox AI Parse OK. If you do not want the log, disable or delete that node; it is set to continue on error.

Credential IDs in the export are placeholders (`REPLACE_ME`).

## Test

See [DEMO.md](DEMO.md) for the five fictional emails and the expected outcomes. Short version:

1. Import the workflow and attach the credentials above. Keep the workflow **inactive** until you are ready.
2. To test without a live email: pin one item from `sample-data/emails.json` on the Gmail Trigger (copy a single object from the `emails` array). The draft and mark-as-read steps will fail without a real Gmail message id — that is expected. To test only the AI and parser, pin the sample on "Normalize Email" instead.
3. To test end to end, activate the workflow and send one of the sample messages from an account you control to the connected inbox. Expect a Gmail draft in the same thread (**not** sent), the source message marked read, an Airtable row if configured, and a Slack post only for the urgent sample (and for a forced parse failure).
4. The spam sample includes a prompt-injection line. It should still be categorized as `spam_other`, not urgent, and the draft should be an internal "do not send" note.

## Notes

- If the AI call fails or returns bad JSON, a short holding draft is still saved, `AI Parse OK` is unchecked, and Slack is notified so the email is not silently dropped.
- If Slack or Airtable fails, the draft is still saved (those nodes are set to continue on error).
- Mark-as-read runs only after the draft is created, so a failed draft leaves the message unread and the next poll can retry it.
- Do not put real client mail through a demo instance.

## Related free demos

- [AI lead scoring](https://github.com/austin-automates/n8n-ai-lead-scoring)
- [Stripe / Gumroad → Airtable sync](https://github.com/austin-automates/n8n-sales-airtable-sync)
- [Appointment reminders](https://github.com/austin-automates/n8n-appointment-reminders)
