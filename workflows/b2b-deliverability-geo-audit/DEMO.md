# Demo Outputs

Sample verified outputs captured from real API runs (public domains only, zero PII):

## 1. B2B Email Deliverability & Gateway Audit (Run `Ni2A4fpTgYDHevrXi`, 60 domains)

- 60/60 domains resolved live MX records (`18s` total runtime on `256 MB` RAM).
- Gateway breakdown: `28` Google Workspace, `14` Microsoft Defender / EOP, `11` custom/OVH, `2` Mimecast, `2` Hornetsecurity/Vade, `1` Sophos, `1` Cisco IronPort, `1` Amazon SES.
- DMARC breakdown: `24/60` (`40%`) on `p=none`, `20/60` (`33%`) on `p=reject`, `11/60` (`18%`) on `p=quarantine`, `5/60` (`8%`) missing DMARC.

```json
{
  "domain": "example-fintech.fr",
  "has_mx": true,
  "has_spf": true,
  "spf_valid": true,
  "dmarc_policy": "reject",
  "primary_gateway": "Google Workspace",
  "challenge_response_gateway": false,
  "domain_deliverability_score": 90
}
```

## 2. AI Search GEO & `llms.txt` Monitor (Run `4KHxJAzRR7CASkfMU`, 5 SaaS domains)

- Audited `supabase.com`, `vercel.com`, `stripe.com`, `apify.com`, `linear.app` in `12s` on `256 MB` RAM.
- All 5 expose `/llms.txt` and allow major AI search crawlers (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`).

```json
{
  "domain": "stripe.com",
  "has_llms_txt": true,
  "ai_crawlers_allowed": 11,
  "ai_crawlers_blocked": 0,
  "geo_score": 93,
  "geo_grade": "A"
}
```
