import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const workflow = JSON.parse(readFileSync(new URL('./workflow.json', import.meta.url), 'utf8'));
const transform = workflow.nodes.find(node => node.type === 'n8n-nodes-base.code');
const sample = {
  "results": [
    {
      "video_id": "sampleVideo",
      "status": "ok",
      "transcript": {
        "video_id": "sampleVideo",
        "chunks": [
          {
            "text": "Check the source before quoting a number.",
            "start": 42,
            "timestamp_url": "https://www.youtube.com/watch?v=sampleVideo&t=42s",
            "chapter_title": "Verification"
          }
        ]
      }
    },
    {
      "video_id": "noSubtitles",
      "status": "unavailable"
    }
  ]
};
const rows = runInNewContext('(function () {\n' + transform.parameters.jsCode + '\n})()', {
  $input: { first: () => ({ json: sample }) },
}, { timeout: 1000 });
assert.equal(rows.length, 2);
assert.equal(rows[0].json.kind, 'passage');
assert.equal(rows[0].json.source, sample.results[0].transcript.chunks[0].timestamp_url);
assert.equal(rows[1].json.kind, 'review');
assert.equal(rows[1].json.reason, 'unavailable');
console.log(JSON.stringify(rows.map(row => row.json), null, 2));
