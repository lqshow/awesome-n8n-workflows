# Last-Minute Cancellation Waitlist and Slot Filler

> **Demo build, not a client result.**

This is our own workflow, by Basileion, from [n8n-service-business-workflows](https://github.com/Basileion/n8n-service-business-workflows). The workflows in that repository are free, MIT-licensed demo builds.

![Diagram of the cancellation waitlist workflow](diagram.png)

## What it does

1. An `appointment-cancelled` webhook receives the open slot (`slot_id`, `slot_start`, optional `service`).
2. Ignores a cancellation without a valid `slot_start`, a slot that starts in less than 60 minutes, and a slot a waitlist customer already claimed.
3. Reads the Waitlist tab and offers the slot to the first 3 eligible entries, ordered by `joined_at`.
4. Skips entries that are removed or claimed, opted-out entries, entries without a waitlist_id or without a valid email or phone, entries already offered this slot, entries holding an offer from the last 24 hours, entries waiting for a different service, and entries whose earliest_date/latest_date window excludes the slot day.
5. Sends the offer by email and/or SMS with the slot time and a claim link, then marks the entry `offered` with `offered_slot_id` and `offered_at`.
6. A `waitlist-claim` webhook accepts a claim only if that entry was offered that slot and nobody has claimed it yet. It marks the winner `claimed`, emails the owner, returns the other entries offered that slot to `waiting`, and responds with the result.
7. A `waitlist-reply` webhook matches the reply to the entry, emails the owner, and marks STOP/UNSUBSCRIBE replies as `opted_out` and `removed`.

The workflow offers the slot; it does not change your calendar. The owner confirms the booking after the alert.

## Flowchart

```mermaid
flowchart LR
  A[Webhook<br/>Appointment cancelled] --> B{Valid<br/>cancellation?}
  B -->|Yes| C[Sheets<br/>Read waitlist]
  C --> D[Match waitlist to open slot<br/>first 3 eligible by join date<br/>skip opted-out, held offers,<br/>other services, date windows]
  D --> E[Email<br/>open slot offer]
  D --> F[SMS<br/>open slot offer]
  E --> G[Sheets<br/>Mark offered]
  F --> G
  H[Webhook<br/>Slot claimed] --> I[Decide claim<br/>offered, not taken]
  I --> J{Claim<br/>accepted?}
  J -->|Yes| K[Sheets<br/>Mark claimed]
  K --> L[Owner<br/>slot filled alert]
  L --> M[Sheets<br/>Return other offers<br/>to waiting]
  J -->|No| N[Respond<br/>with result]
  M --> N
  R[Webhook<br/>Waitlist reply] --> S[Match reply<br/>to waitlist entry]
  S --> T[Owner<br/>reply alert]
  T --> U{STOP<br/>reply?}
  U -->|Yes| V[Sheets<br/>Mark opted_out<br/>and removed]
```

## Setup and import

1. Download `cancellation-waitlist.n8n.json` from this folder.
2. In n8n, open the **Workflow** menu, choose **Import from File**, and select the JSON.
3. Connect the credentials listed below.
4. Replace the placeholder values listed below.
5. Create the Google Sheet tab **Waitlist** with headers: `waitlist_id, customer_name, email, phone, service, earliest_date, latest_date, joined_at, status, offered_slot_id, offered_at, claimed_slot_id, claimed_at, opted_out` (optional: `business_name, owner_email`)
6. Test the workflow from the editor (use the Webhook node's Test URL for webhook triggers).
7. Publish (or activate) the workflow, then point cancellation events at the Production URL for `appointment-cancelled`, claims at `waitlist-claim`, and waitlist replies at `waitlist-reply`.


## Credentials to connect

- Google Sheets OAuth2
- Email (SMTP or Gmail OAuth2)
- Twilio API, if you send SMS

## Placeholders to replace

- `YOUR_WAITLIST_SHEET_ID`
- `hello@YOURDOMAIN.com`
- `owner@YOURDOMAIN.com`
- the Twilio from-number
- the default booking link base `https://YOURDOMAIN.com/book` (or send `booking_link_base` in the cancellation payload)

## Environment variables

- `TWILIO_FROM` — your Twilio sending number (or edit the from-number placeholders directly)

## Webhook paths

- `appointment-cancelled` — open slot from a cancellation; offers it to the first eligible waitlist entries
- `waitlist-claim` — a waitlist customer claims the slot; first valid claim wins
- `waitlist-reply` — waitlist replies; emails the owner and marks STOP/UNSUBSCRIBE replies as opted out and removed

## Notes

- Workflow timezone: America/New_York.
- The 3-offer limit, 60-minute minimum notice, and 24-hour offer hold can be changed in the Match Waitlist To Open Slot Code node.
- You must have consent to text or email customers.

## Sample input

Send this body to the `appointment-cancelled` webhook, replacing the start time with one at least 60 minutes in the future:

```json
{
  "slot_id": "S-100",
  "slot_start": "2030-01-15T14:00:00-05:00",
  "service": "cleaning"
}
```

Expected result: up to three eligible waitlisted customers receive an offer, and their rows are marked `offered`.

## Dependencies

- n8n Cloud or self-hosted n8n; built-in n8n nodes only
- Google Sheets OAuth2
- Email via SMTP or Gmail OAuth2
- Twilio API, only if sending SMS (Twilio charges for messages)
- A booking or calendar system that can send cancellation webhooks

## Testing

Local offline tests of the workflow's Code nodes passed with fictional data. The complete workflow has not been run end to end in n8n with connected services.

## License

MIT. See [LICENSE](LICENSE).
