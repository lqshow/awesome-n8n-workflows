# Recover an existing Seedance video task

This n8n workflow retrieves one video job by the ID from its original creation receipt. It is useful after an earlier execution timed out or when another operator needs to check the result. The workflow makes one lookup per manual run.

## Dependencies

- n8n 2.41.3 or later. The workflow uses only the built-in Manual Trigger, Code and HTTP Request nodes.
- An Ace Data Cloud credential with access to the Seedance task API and to the original job.
- A task already created by the operator's application.

## Set up and run

1. Import [seedance-task-recovery.n8n.json](seedance-task-recovery.n8n.json) in n8n.
2. In **Original task ID**, replace the placeholder with the top-level `task_id` from the original creation response.
3. In **Retrieve Seedance task**, choose your own HTTP Bearer Auth credential. Keep the credential in n8n's credential store.
4. Execute the workflow manually and read **Summarize task state**. If it returns `pending`, use the same ID for another lookup after your chosen delay.
5. Open any returned video URL in an authorized client and confirm that the asset matches the expected brief before delivery.

| State | Meaning |
| --- | --- |
| `pending` | The task response has no finish time yet. |
| `succeeded` | The completed response reports success and includes a video URL. |
| `failed` | The completed response reports a failure. Inspect the job before requesting a replacement. |
| `succeeded-without-video` | The response reports success, and delivery is still pending while the missing URL is investigated. |
| `unrecognized-terminal-response` | The task has a finish time with an unexpected response shape. |

HTTP errors stop at the request node. A lookup response for a different task also stops the workflow. For temporary lookup errors, repeat the lookup with the same ID.

The [public Seedance task guide](https://docs.acedata.cloud/en/guides/seedance/seedance_tasks) documents the lookup contract. The Ace Data Cloud team authored this example.
