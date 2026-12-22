# Check Ollama token count provenance

Import `check-ollama-token-count-provenance.json` into a self-hosted n8n instance. The workflow compares the usage fields exposed through three local Ollama call paths using synthetic support tickets. It is inactive on import, and measurement submission is disabled.

1. Install the `n8n-nodes-neomundi` community node.
2. Run Ollama and make a local model available. The HTTP nodes default to `http://ollama:11434`; change the URL for your installation.
3. Select your Ollama credential in the model node and check the requested model names.
4. Trigger the workflow manually to inspect token-count provenance. No NeoMundi API key is needed for this dry run.

[Upstream demonstration and evidence from two runs in n8n 2.50.5](https://github.com/neomundi-io/neomundi-integrations/blob/2e8925903fe201c1363ab2c54d7d3ebaa397f499/integrations/n8n/DEMO.md). The copy removes the instance-specific exported credential binding. The adapted export was checked as JSON, but was not run again.

License: MIT. See `neomundi-token-counts-LICENSE.txt`. Submitted on behalf of NeoMundi.
