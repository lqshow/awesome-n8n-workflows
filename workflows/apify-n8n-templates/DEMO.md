# Demo notes

These workflows call Apify synchronously and need a real `APIFY_TOKEN`. The sample inputs already inside each workflow are safe public examples.

Email hygiene sample inputs in `01-email-mx-verifier-n8n.json`:

- `hello@example.com`
- `google.com`
- `test@mailinator.com`
- `user@gmial.com`

Equivalent API call, with the token read from the environment:

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/0xnut6~apify-email-mx-verifier/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"emails":["hello@example.com","google.com","test@mailinator.com","user@gmial.com"]}'
```

The Actor returns one dataset item per input, including a verdict that the workflow uses to route the row to **Clean List** or **Review / Suppress**.

Do not commit an Apify token. Pass it only through the environment or an n8n Header Auth credential.
