# n8n CLI demo with local responses

The workflow ran on n8n 2.41.3 in an isolated container with networking disabled. A loopback HTTP fixture returned known task states, so this demonstration used no Ace Data Cloud credential and made no video creation requests.

For the demo, the imported workflow used fixture task ID `00000000-0000-4000-8000-000000000041`, a loopback endpoint and a dummy n8n credential. The node types, expressions, wiring and output logic matched the submitted workflow. Each case was imported and executed with `n8n execute --id=<imported-id> --rawOutput`.

| Fixture response | Last node output | Lookup requests |
| --- | --- | --- |
| Task has no finish time | `pending` | 1 |
| Completed with nested video URL | `succeeded` with the fixture URL | 1 |
| Completed with a failed result | `failed` | 1 |
| Completed with success but no asset | `succeeded-without-video` | 1 |

All four nodes ran once per case and each POST used the original request ID. [Demo results](demo-verification.json)
