# Video Download, Transcription & SRT Subtitles Workflow

An n8n webhook workflow that accepts a public video URL, downloads the media file, generates timestamped SRT/VTT subtitles, and returns both artifacts in one JSON webhook response.

## Key Features

- Built-in n8n nodes only (`Webhook`, `HTTP Request`, `IF`, `Wait`, `Respond to Webhook`) with `$env.SUPRSONIC_API_KEY` secret hygiene (zero hardcoded credentials).
- Also compatible with the Official n8n Verified Community Node [`n8n-nodes-suprsonic`](https://www.npmjs.com/package/n8n-nodes-suprsonic) on n8n Cloud and self-hosted n8n.
- Long videos included: a download that outlasts one request is waited for and collected.
- Deterministic JSON webhook output suitable for content repurposing, localization, and RAG pipelines.

## Files

- `video-download-transcribe-subtitles.json`: Importable n8n workflow JSON.
- `DEMO.md`: Sample `curl` request and expected JSON response.

## Dependencies & Setup

1. **n8n** (Cloud or self-hosted, v1.80+).
2. **Suprsonic API Key**: Create an account at [suprsonic.ai](https://suprsonic.ai/integrations/n8n) (includes 25 free credits on signup; optional non-expiring credit packs start at $9 / 500 credits, no monthly subscription required).
3. Set the environment variable `SUPRSONIC_API_KEY` on your n8n instance (or swap the HTTP Request nodes for the verified `n8n-nodes-suprsonic` community node).
4. Import `video-download-transcribe-subtitles.json` in n8n and activate the workflow.

## Usage

See [`DEMO.md`](./DEMO.md) for a complete `curl` example and expected response structure.
