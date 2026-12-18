# Five CRM tasks on each side. Who got missed?

A team is moving a demo request workflow. At the same cutoff, the old and new
queues each have five open follow-up tasks. Would you switch over?

**Decide what should happen first.** Each unanswered request needs one task
with the assigned team. Once the person replies, no follow-up task should
remain open. Four of the five people are still waiting.

## Dependencies

Use an n8n instance with Manual Trigger, Edit Fields (Set) and JavaScript Code
nodes enabled. The separate offline demo and tests use Node.js 24 with no
packages to install. You only need one of these two ways to try the example.

## Try it in n8n

1. Download [the workflow JSON](compare-queues.json) using GitHub’s download
   button. In a test instance of n8n, use **Import from File**. Leave it inactive.
2. Choose **Execute workflow** and open **Compare open tasks**. Look at
   `changes` before you open `sharedErrors`. Which request did both queues
   get wrong in exactly the same way?
3. Open **Two queues and five requests**. Change D45’s `replied` field from
   `true` to `false`. Leave both task lists alone. Predict which result will
   change and run the workflow again.

The manual workflow uses built-in nodes and synthetic data. It makes no
external calls and needs no credentials. Use only invented records. Your
instance may retain the inputs and results.

<details>
<summary>Compare your answer with the original five requests</summary>

| Request | Required | Before | After | What to investigate |
| --- | --- | --- | --- | --- |
| D41 | West | West | West | Correct on both sides |
| D42 | East | East | None | Missing task |
| D43 | East | East | East twice | Two distinct tasks |
| D44 | West | West | East | Wrong team |
| D45 | None | West | West | Both kept a task after a reply |

D42 and D43 cancel out in the total. D44 changes team without changing the
count. D45 is invisible even when comparing the two queues request by request.
Only the independent reply record exposes that mistake.

Changing the reply to false clears D45 from `sharedErrors`. The same three
requests remain in `changes`. These snapshots cannot establish whether a
message was sent or why a task appeared.

</details>

## What if an export is incomplete?

Change `after.complete` to `false` and run again. The comparison should stop.
An absent task in a partial export might still exist. Snapshot labels and
completeness flags are assertions by the exporter. Verify the cutoff, filters
and pagination separately.

Within each export, an identical row with the same task ID counts once.
Conflicting rows for the same ID stop the run. Across exports, the comparison
uses the request ID and the list of assigned teams, preserving repeats.
Task IDs can change during migration. A request with different errors on the
two sides appears in `changes`. Inspect `details` for both results.

## Offline demo

From this folder, run `node demo.cjs`. The demo runs the comparison code in
the bundled JSON. It changes a reply and marks one export incomplete in
memory. Neither edit changes the file.

```text
Original snapshot
Tasks before and after: 5 5
Changed requests: D42, D43, D44
Identical mistakes: D45
Only D45 reply status changed
Tasks before and after: 5 5
Changed requests: D42, D43, D44
Identical mistakes: none
Incomplete export: comparison stopped
```

To test the included JavaScript without n8n, run `node --test test.cjs`
from this directory with Node.js 24. The tests use a stand-in for the Code
node input. They do not start n8n or connect to a CRM.

We checked the original, changed-reply and incomplete-export cases through
the n8n 2.49.9 CLI on Node.js 24.21.0 in an isolated instance, adding temporary
workflow IDs and names for the three imports. The first two runs returned the
results above. The third stopped at the completeness check. We did not test
the editor or a hosted instance.

## Source and reuse

Adapted from [Hermes Labs’ CRM queue exercise](https://github.com/hermes-labs-ai/research-replay-labs/tree/d7377742ddd48fbb960ff1465eddd6b63db43af5/examples/crm-queues).
The workflow and tests are unchanged. This version adds a command-line demo
and setup notes. The material in this directory retains the original
[CC BY 4.0 licence](LICENSE).
