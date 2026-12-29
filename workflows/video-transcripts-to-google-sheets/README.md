# Video Transcripts to Google Sheets (free n8n template)

Batch-transcribe **YouTube, TikTok, Instagram Reels and Facebook** videos into Google Sheets, including the **3-second hook** and **SRT** subtitles. Built-in n8n nodes only (Manual Trigger, Schedule Trigger, Google Sheets, Code, HTTP Request).

The workflow reads video links from a sheet, sends the pending ones to [pegton/video-transcripts](https://apify.com/pegton/video-transcripts) on Apify, and writes platform, title, source (`captions` or `asr`), 3-second hook, transcript, word count, SRT and status back onto the same row. Rows that already have a status are skipped, so the next run only picks up new links.

![Overview](./video_transcripts_bento.png)

## Files

- `video-transcripts-to-sheets.json` — importable n8n workflow
- `sample_urls.csv` — 4 input links (1 YouTube Short, 1 TikTok, 1 Instagram Reel, 1 Facebook video)
- `sample_output.csv` — the 4 result rows written by the workflow
- `video_transcripts_bento.png` — overview graphic
- `LICENSE` — MIT

## Setup

1. In n8n choose *Workflows → Import from File* and select `video-transcripts-to-sheets.json`.
2. Create a Google Sheet whose header row starts with `video_url` and `status` (full header in `sample_output.csv`). Paste links under `video_url` and leave `status` empty.
3. Open **Read Sheet Rows** and **Write Results to Sheet**, sign in with Google, and select the spreadsheet and tab.
4. Open **Transcribe with Apify → Credential → Header Auth** and create a credential with **Name** `Authorization` and **Value** `Bearer <YOUR_APIFY_TOKEN>`.
5. Click **Test workflow**. Enable the **Schedule Trigger (disabled)** node to run it daily.

## Demo

Cloud run on 23 December 2026 with the 4 sample links: 4/4 succeeded, 1 from captions and 3 with Whisper ASR. Result rows are in `sample_output.csv`.

| Platform | Source | Words | 3-second hook |
| --- | --- | --- | --- |
| YouTube | captions | 70 | I just bought a $20,000 robot. Let's see how it |
| TikTok | Whisper ASR | 184 | Welcome to Max |
| Instagram Reels | Whisper ASR | 195 | Peter Simcock, welcome. Peter, it's |
| Facebook | Whisper ASR | 131 | How to share with just |

## Dependencies

- n8n (self-hosted or Cloud) with Google Sheets OAuth2
- Apify account and API token for `pegton/video-transcripts`
- Price on Apify (28 December 2026): $0.005 per transcript from existing captions; $0.01 per started 2 minutes of audio for Whisper AI when a video has no captions; failed, private or silent videos $0. The template sets `maxChargeUsd` to `"0.50"` per request.

## Source

Upstream repository with the same workflow, examples and validation script: https://github.com/zapparelo/video-transcripts-n8n-template (MIT). Submitted by the author (pegton).
