# Demo: Video Download & SRT Subtitles Webhook

## 1. Trigger the Workflow

```bash
curl -X POST https://your-n8n-instance.example.com/webhook/suprsonic-video-subtitles \
  -H "Content-Type: application/json" \
  -d '{
    "video_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "format": "mp4",
    "subtitle_format": "srt"
  }'
```

## 2. Expected JSON Response

```json
{
  "status": "ok",
  "video_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "download": {
    "success": true,
    "data": {
      "status": "done",
      "download_url": "https://...",
      "title": "...",
      "duration_seconds": 213
    }
  },
  "subtitles": {
    "success": true,
    "data": {
      "format": "srt",
      "subtitle_content": "1\n00:00:00,000 --> 00:00:03,200\n..."
    }
  }
}
```

## Notes

- Zero credits are charged if an upstream download or subtitle call fails.
- A long video keeps the webhook waiting: the workflow asks again until the file is ready, which is free.
- You can replace `format` with `mp3` for audio-only extraction or `subtitle_format` with `vtt` for WebVTT output.
