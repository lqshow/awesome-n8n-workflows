# Demo: AI Gmail inbox triage

This packet includes five fictional emails in `sample-data/emails.json`, one per category. They are shaped like the Gmail Trigger payload when **Simplify** is off. Use them to check the classifier and parser before you connect a live inbox.

## Sample outcomes

| Sample | Expected category | Draft | Slack `#inbox-urgent` |
| --- | --- | --- | --- |
| Urgent outage / booking failure | `urgent` | A short holding reply for a human to review | Yes |
| New-business inquiry | `sales_lead` | A polite next-step draft | No |
| Product / app error | `support` | A troubleshooting draft | No |
| Double charge | `billing` | A billing-review draft | No |
| Promo / prompt-injection pitch | `spam_other` | An internal "do not send" note | No |

The spam sample tries to talk the model into marking itself urgent. It should still land in `spam_other`.

## Parser fallback

Temporarily break the model (a bad prompt or a very low max-token setting) and run one sample through **Normalize Email → Agent → Parse & Validate**. Expect:

- a short holding draft (or a flagged stub)
- `AI Parse OK` unchecked
- a Slack alert, so the message is not dropped

## End-to-end (optional)

Activate the workflow and send one sample from an account you control to the connected inbox. Confirm:

1. A Gmail draft exists in the same thread and was **not** sent.
2. The original message is marked read (only after the draft is created).
3. An Airtable row is written if that node is configured.
4. Slack fires only for urgent mail or a failed parse.

Do not run this against real client mail on a demo instance.

A 60–90 second walkthrough script lives in the canonical repo: [demo-script.md](https://github.com/austin-automates/n8n-ai-inbox-triage/blob/main/demo-script.md).
