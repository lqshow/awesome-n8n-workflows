# YouTube playlist to timestamped passages

A playlist can include a talk with captions and another with no usable transcript. Keep the second video visible for review while preserving a playable source link for each passage in the first.

## Run the workflow

1. On an n8n installation that allows community nodes, install **n8n-nodes-transcriptfeed** from Settings → Community Nodes. The Manual Trigger and Code nodes are built into n8n.
2. Import [workflow.json](./workflow.json). Open **TranscriptFeed Batch Chunks**, select a TranscriptFeed API credential in n8n and replace the playlist placeholder with the ID of a public playlist you have permission to process. Keep the key in the credential store.
3. Run manually. The sample configuration requests up to two videos, English or automatic captions, 512-token chunks and 64 tokens of overlap. Speech-to-text fallback is off. Live reads use a metered account. [Current pricing](https://transcriptfeed.com/pricing) lists one credit per unique live video and half a credit for cached reads.
4. Check **Separate passages and exceptions**. Send only rows with `kind = passage` to your index. Keep `source` with the text so a reader can jump to the quoted moment. Route `kind = review` to a human queue. When several passages overlap, check the video and time before treating them as separate sources.

## Reproduce the transformation offline

Save the two files in one directory and run `node demo.mjs` with Node.js 20 or newer. The demo reads the exact Code node from the export and supplies two synthetic results locally. The video IDs are placeholders. It makes no API requests. Expected output follows.

```json
[
  {
    "kind": "passage",
    "video_id": "sampleVideo",
    "chapter": "Verification",
    "start_seconds": 42,
    "text": "Check the source before quoting a number.",
    "source": "https://www.youtube.com/watch?v=sampleVideo&t=42s"
  },
  {
    "kind": "review",
    "video_id": "noSubtitles",
    "reason": "unavailable"
  }
]
```

If the live node reports a credential error, check the selected n8n credential. If the Code node reports a missing results array, check that the preceding operation is Batch with JSON output. If the output is empty, check the playlist and any filters before continuing.

[Batch configuration and n8n setup](https://transcriptfeed.com/guides/youtube-transcripts-n8n-dify) · [Original community node template](https://github.com/transcriptfeed/n8n-nodes-transcriptfeed/blob/70fb57fab36b558b80e277f9a5cf0e5053d14f52/workflows/youtube-rag-ingestion.json) · [MIT license](./LICENSE)
