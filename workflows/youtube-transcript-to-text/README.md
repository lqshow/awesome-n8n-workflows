# YouTube transcript to text (ScrapingRabbit) for n8n

[ScrapingRabbit](https://scrapingrabbit.com) · [API docs](https://scrapingrabbit.com/docs)

Turn a YouTube video URL into its transcript as one plain-text block and a timestamped version, ready to pass to a summarizer, a doc, a sheet or a search index. The workflow uses only built-in n8n nodes (Manual Trigger, Edit Fields, HTTP Request, Code), so no community node is needed and it also runs on n8n Cloud.

## Run it

1. Import [youtube-transcript-to-text.n8n.json](youtube-transcript-to-text.n8n.json) with **Import from File**. The workflow is inactive and starts manually.
2. Get an API key at https://scrapingrabbit.com. New accounts get 1,000 free credits with no card. Each transcript call costs 10 credits, and failed calls are free. After the free credits it is paid; see https://scrapingrabbit.com/pricing.
3. Create a **Header Auth** credential with **Name** `x-api-key` and **Value** set to your key. Select it in the **Get transcript** node. Keep the key out of workflow fields, code and exports.
4. In **Video input**, set `video_url` to a YouTube watch, share or Shorts link.
5. Execute the workflow and open **Build plain text**.

The HTTP Request node makes one `GET https://api.scrapingrabbit.com/v1/youtube/transcript?url=...`, with a 90-second timeout. There is no retry or pagination. To process many videos, replace **Video input** with your own source (a sheet, an RSS feed, a webhook). Each item is then one paid call.

## Output

One item:

| Field | Meaning |
| --- | --- |
| `video_id` | YouTube video ID |
| `language` | Transcript language code |
| `is_auto_generated` | `true` when YouTube generated the captions automatically |
| `segment_count` | Number of caption segments |
| `word_count` | Words in `text` |
| `text` | All segments joined into one block |
| `timestamped` | One line per segment, such as `[0:18] ...` |

If the video does not exist or has no captions, the API answers HTTP 404 with `UPSTREAM_NOT_FOUND` (not charged), and the run stops at **Get transcript**. A `success: false` answer that reaches the Code node also stops the run, with the API's `code` and `message`.

## Verification

On 2026-12-18 I ran this exact workflow from the n8n CLI (`n8n import:workflow`, `n8n execute`), using n8n 2.50.15 on Node.js 24.21.0 (macOS) with a real API key in a Header Auth credential:

- `https://www.youtube.com/watch?v=dQw4w9WgXcQ`: status `success`, all four nodes ran. Output: `video_id` `dQw4w9WgXcQ`, `language` `en`, `is_auto_generated` `false`, `segment_count` 61, `word_count` 487. The first timestamped line was `[0:01] [♪♪♪]`.
- A non-existent video ID: the run stopped at **Get transcript** with HTTP 404 and `UPSTREAM_NOT_FOUND`.

Not tested: importing through the browser editor, and n8n Cloud. Transcripts and their availability can change over time.

## Dependencies

- n8n with built-in nodes only (tested on 2.50.15)
- A ScrapingRabbit API key (hosted service; free credits, then paid)

## License

MIT. Disclosure: written by the ScrapingRabbit maintainer.
