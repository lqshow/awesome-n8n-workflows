# Demo: flow diagrams and example input

## 1. AI follow-up for new service requests

```mermaid
flowchart LR
    A[Webhook<br>Receive form submission] --> B[Configuration<br>Edit Fields]
    B --> C[Validate and normalize lead<br>Code]
    C --> D{Is the submission valid?}
    D -- no --> E[Respond: invalid input<br>400]
    D -- yes --> F[Respond: thank you<br>200]
    F --> G[Build AI request<br>Code]
    G --> H[Classify lead and draft reply<br>HTTP → Anthropic Messages API]
    H --> I[Parse AI result<br>Code + guardrails]
    I --> J{Is it spam?}
    J -- yes --> K[Spam: stop here]
    J -- no --> L{Safe to auto-reply?}
    L -- yes --> M[Send reply to lead<br>SMTP]
    M --> N[Build owner summary<br>Code]
    L -- no: doubt / price / API error --> N
    N --> O[Notify business owner<br>SMTP]
    O --> P[Log lead in Google Sheets<br>optional]
```

Example request (fictional data; Dutch and English field names are both accepted):

```bash
curl -X POST https://YOUR-N8N/webhook-test/lead-followup \
  -H 'content-type: application/json' \
  -d '{"name":"Jan de Vries","email":"jan@example.com","phone":"0600000000","service":"Roof repair","message":"My roof has been leaking near the chimney since yesterday."}'
```

The webhook answers `200` with a thank-you JSON for valid input and `400` for invalid input. Claude then returns a structured classification (service, urgency, missing information, spam flag) plus a short reply draft; drafts that mention prices or amounts are never sent automatically.

## 2. Reply to Google Business reviews with Claude

```mermaid
flowchart LR
    A[Every hour<br>Schedule] --> C[Configuration<br>Edit Fields]
    W[Webhook<br>reviews from another platform] --> C
    C --> D{Called by the webhook?}
    D -- no --> G[Get reviews<br>Google Business Profile]
    D -- yes --> N[Normalize webhook reviews]
    G --> S[Select new unanswered reviews<br>static data + max age]
    N --> S
    S --> B[Build AI request] --> H[Draft reply<br>HTTP → Anthropic Messages API]
    H --> K[Safety checks<br>length, banned words, contact details, AI flag]
    K --> Q{Auto-post?<br>4-5 stars, clean, toggle on}
    Q -- yes --> P[Post reply to Google]
    Q -- no --> X[Send each review for approval<br>Execute Workflow, one run per review]
    X -. separate run per review .-> T[Approval run<br>Execute Workflow Trigger]
    T --> M[Ask owner to approve<br>E-mail Send and Wait: form]
    M --> R[Read decision]
    R --> F{Post to Google?}
    F -- yes --> P
    F -- no / other platform / expired --> L
    P --> L[Prepare log row] --> Z[Log to Google Sheets<br>optional]
```

The review workflow was tested end-to-end in n8n with the Google Business Profile, Anthropic and SMTP endpoints replaced by local mock servers (no real customer data).
