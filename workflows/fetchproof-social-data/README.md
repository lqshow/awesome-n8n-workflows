# Fetchproof social data workflows

Four n8n workflows that pull public social data over plain HTTP Request nodes. No community nodes. They're also maintained at [fetchproof/n8n-templates](https://github.com/fetchproof/n8n-templates) (MIT).

| File | What it does | Credits per run |
|---|---|---|
| [`youtube-transcript-and-metadata.json`](./youtube-transcript-and-metadata.json) | YouTube URL in, one record out: title, channel, views, likes, chapters, transcript text and timestamped segments | 2 (1 if the video has no transcript) |
| [`meta-ad-library-competitor-monitor.json`](./meta-ad-library-competitor-monitor.json) | Every Monday 8am, pulls a brand's active Meta Ad Library ads for one country, one row per ad, sorted by days running | 1 per page |
| [`tiktok-viral-video-researcher.json`](./tiktok-viral-video-researcher.json) | TikTok keyword search ranked by views divided by the creator's follower count | 1 per page |
| [`instagram-creator-audit.json`](./instagram-creator-audit.json) | Instagram handle in, one record out: followers, bio link, reel/carousel/photo mix over the latest 12 posts, posting cadence, top hashtags | 2 |

## Dependencies

- n8n 1.x (all four were imported into a fresh n8n install to check they load)
- A [Fetchproof](https://fetchproof.com) API key. New accounts get 100 free credits, then it's prepaid ($27 for 25,000 credits, no subscription). Failed or blocked requests aren't charged.
- Nothing else. No Google, Notion or Telegram accounts.

## Setup

1. In n8n, create a **Header Auth** credential: name `x-api-key`, value your key (it starts with `fp_`). No key is stored in any of the JSON files.
2. **Workflows → Import from File**, pick a JSON file.
3. Open each HTTP Request node and select the credential. n8n doesn't carry credentials across instances, so do this once per node.
4. Edit the Set node (`Video URL`, `Competitor`, `Keyword` or `Handle`) and run it.

The HTTP nodes are set to continue on error, so a bad input comes through as an item with `ok: false` instead of stopping the workflow.

## What the output looks like

These are the Code nodes run against the example responses in the [API reference](https://api.fetchproof.com/openapi.json), not a live capture.

TikTok researcher, keyword `how to tie a tie` (caption and URL trimmed):

```json
{ "handle": "jmossis", "followers": 337600, "plays": 69400000, "outlier_ratio": 205.57, "likes": 2400000, "comments": 9123, "shares": 602300 }
{ "handle": "rjpace1",  "followers": 3284,   "plays": 100800,   "outlier_ratio": 30.69,  "likes": 2373,    "comments": 84,   "shares": 484 }
{ "handle": "dadadvicefrombo", "followers": 5000000, "plays": 1700000, "outlier_ratio": 0.34, "likes": 98700, "comments": 723, "shares": 6183 }
```

Instagram audit, handle `natgeo` (the reference example has 3 posts; a live call returns up to 12):

```json
{
  "ok": true, "handle": "natgeo", "name": "National Geographic", "verified": true,
  "followers": 268108776, "following": 195,
  "posts_checked": 3, "reels": 2, "carousels": 0, "photos": 1,
  "last_post": "2026-11-07", "avg_days_between_posts": 8.7, "posts_per_week": 0.8,
  "credits_used": 2
}
```

## Limits worth knowing

- Instagram doesn't expose like or view counts to signed-out visitors, so the audit covers cadence and formats, not engagement. Only the latest 12 posts come back.
- TikTok keyword search accepts `date_posted`, `sort_by` and `region` but ignores them. Filter on the `posted` field if you need recent videos only.
- Follower counts for large TikTok accounts are rounded by TikTok, so `outlier_ratio` is a ranking signal, not an exact figure.

Disclosure: these are maintained by the people who build Fetchproof.
