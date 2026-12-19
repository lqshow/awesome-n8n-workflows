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
      "download_url": "https://...",
      "title": "...",
      "duration": 212
    }
  },
  "subtitles": {
    "success": true,
    "data": {
      "format": "srt",
      "subtitles": "1\n00:00:00,000 --> 00:00:03,200\n..."
    }
  }
}
```

## Notes

- Zero credits are charged if an upstream download or subtitle call fails.
- You can replace `format` with `mp3` for audio-only extraction or `subtitle_format` with `vtt` for WebVTT output.
