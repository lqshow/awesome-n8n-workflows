# Global B2B VAT, FX & Tariff Compliance Bridge (n8n #26394)

Official n8n template: [n8n #26394](https://n8n.io/workflows/26394-validate-vat-fx-rates-and-tariffs-with-eu-vies-brazil-bcb-and-us-fed-register/) · [MCP Server (MIT)](https://github.com/ldc861117/global-b2b-compliance-mcp) · [Glama v1.0.0](https://glama.ai/mcp/servers/ldc861117/global-b2b-compliance-mcp)

Deterministic n8n workflow and zero-key stdio MCP bridge for cross-border B2B finance and compliance checks:

- **EU VIES VAT validation** (including `GR -> EL` and `XI` prefix normalization + transient error handling)
- **Brazil Central Bank (BCB) PTAX official FX lookup** via official OData API
- **US Federal Register tariff & trade notice audit** via official Federal Register API v1
- **Mexico DOF regulatory queries**

## Setup

1. Import [`n8n-26394-mcp-bridge.json`](n8n-26394-mcp-bridge.json) into n8n (**Import from File**), or install directly from [n8n #26394](https://n8n.io/workflows/26394-validate-vat-fx-rates-and-tariffs-with-eu-vies-brazil-bcb-and-us-fed-register/).
2. Zero API keys are required for official public registry queries in local stdio mode (`npx -y github:ldc861117/global-b2b-compliance-mcp`).

## 3-Second Zero-Dependency Smoke Verification

Verify the contract schemas offline using the Python 3 stdlib smoke CLI from the [v1.0.0 release](https://github.com/ldc861117/global-b2b-compliance-mcp/releases/tag/v1.0.0):

```bash
curl -sLO https://github.com/ldc861117/global-b2b-compliance-mcp/releases/download/v1.0.0/global-b2b-compliance-smoke-cli-v1.0.0.py
python3 global-b2b-compliance-smoke-cli-v1.0.0.py --self-test
```
