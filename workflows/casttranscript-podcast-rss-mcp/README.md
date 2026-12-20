# CastTranscript Podcast RSS to Transcript MCP Workflow for n8n

[CastTranscript MCP Docs](https://casttranscript.com/mcp) · [npm: `@casttranscript/mcp`](https://www.npmjs.com/package/@casttranscript/mcp) · [GitHub](https://github.com/ACs-del/casttranscript-mcp)

Monitor any public podcast RSS feed in n8n, call the zero-auth Streamable HTTP MCP endpoint (`https://casttranscript.com/mcp`) via `find_podcast_episode`, and produce show metadata plus ready-to-transcribe deep links.

## Setup

1. Import `podcast-rss-to-transcript-workflow.json` into n8n (**Import from File**).
2. Replace the sample RSS feed URL with any public Apple Podcasts, Spotify, Castbox, iHeart, Acast, or RSS feed.
3. No API key is required for calling the MCP `find_podcast_episode` tool at `https://casttranscript.com/mcp`.

## License

MIT
