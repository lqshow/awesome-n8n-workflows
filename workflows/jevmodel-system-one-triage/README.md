# JevModel System One Decision Triage Routing for n8n

[JevModel](https://jevmodel.org/jev-n8n/) · [npm: `n8n-nodes-jevmodel`](https://www.npmjs.com/package/n8n-nodes-jevmodel) · [GitHub](https://github.com/ACs-del/n8n-nodes-jevmodel)

Route incoming webhook support tickets using calibrated typed decisions (`choice` department, `score` urgency, and `noul` human escalation flag) with **$0 output token billing** across 11 hosted decision models.

## Setup

1. Import `jevmodel-triage-workflow.json` into n8n (**Import from File**).
2. Optional: install the declarative community node `n8n-nodes-jevmodel` (**Settings → Community Nodes**) if you want native node controls for `google/gemini-decision-2`, `google/gemini-decision-1`, `jev-latest`, and other models.
3. Configure an **HTTP Header Auth** credential using your JevModel API key from [jevmodel.org/dashboard](https://jevmodel.org/dashboard/) (`Authorization: Bearer <KEY>`). Keep API keys in n8n credentials rather than workflow JSON.
4. Note: the default `Idempotency-Key` prevents duplicate billing when retrying identical requests within 24 hours.

## License

MIT
