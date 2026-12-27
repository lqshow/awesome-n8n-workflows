# Did the caller book?

A pending call turns into a booking later that week. A provider also retries an event. How many calls should the weekly report count?

Import [call-review-example.json](./call-review-example.json) into n8n and run it once. Ten fictional events become eight calls. **3 of 5 new service requests booked (60%).** The two unresolved requests keep their reasons, so someone can follow up.

[Try the same events in a browser](https://cholab.kr/work/calls/) · [20-second walkthrough](https://cholab.kr/work/calls/walkthrough.mp4) · [한국어](./README.ko.md)

| Try this in the browser | Events | Calls | Confirmed bookings |
| --- | ---: | ---: | ---: |
| Start the week | 8 | 8 | 2 of 5 |
| Repeat an event | 9 | 8 | 2 of 5 |
| Record a later booking | 10 | 8 | 3 of 5 |

The browser shows the changes one at a time. The n8n example starts with all ten events and produces JSON.

## Run it in n8n

1. Download the raw JSON file. Review the three short JavaScript snippets before importing.
2. Create an empty workflow. Choose **Import from File** in the workflow menu, then select the JSON file.
3. Click **Execute workflow**. Leave it unpublished. Select **Weekly report** and open the JSON output.
4. Compare it with [expected.json](./expected.json). No network requests or messages come from these nodes.

Tested by importing and executing this file with n8n 2.50.20. Requires the built-in Manual Trigger and JavaScript Code nodes. No community packages, paid APIs or credentials. The workflow needs an existing n8n instance. Running workflows on metered plans may use that plan's allowance.

## Read the result

```json
{
  "summary": "3 of 5 new requests booked (60%).",
  "distinctCalls": 8,
  "unbooked": [
    "C245 · No slot available",
    "C247 · Awaiting reply"
  ],
  "otherCalls": 2,
  "review": ["C248"],
  "duplicateEventsIgnored": 1,
  "statusChanges": 1
}
```

- **Ten fictional events** supplies a single branch and one reporting week. Only call ID, event ID, update time, intent and outcome enter the calculation.
- **One outcome per call** ignores matching deliveries of the same event. A reused event ID with different content stops the run. The most recent update wins regardless of input order. Distinct updates at the same instant for one call require review and stop the run.
- **Weekly report** uses confirmed service requests as the denominator. The two unrelated calls and one ambiguous call stay out. With no confirmed requests, the report says so and omits the percentage.

This is a teaching example. It groups one input batch in memory. It has no database, cross-run deduplication, calendar filter, live phone connection or downstream action. The event format assumes sample IDs such as `C241` and `ev-61`. The update counter counts additional distinct events for a call, even if two updates describe the same status. Use fictional records only.

## Check without n8n

Use Node.js 22 or newer and run `node check.cjs` in this folder. The optional check runs the bundled JavaScript against the sample, 256 shuffles, conflicting events, reversed order, empty input and unknown outcomes. It checks the file digest before executing the bundled snippets. No install step.

The example and tests are available under the [MIT license](./LICENSE). n8n is a separate product with its own license.

[Original example and test files](https://github.com/choterry77777-ux/n8n-call-review)
