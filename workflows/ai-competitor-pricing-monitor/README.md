![AI Competitor & Pricing Change Monitor for n8n](assets/cover.png)

# AI Competitor Page Summary

Get a scheduled digest of pricing, product details and announcements from one public URL. Runs on built-in n8n nodes and sends the digest to either SMTP email or a webhook.

~~~mermaid
flowchart LR
  A["Schedule or manual run"] --> B["Fetch page"]
  B --> C["Extract readable text"]
  C --> D["Summarize with LLM"]
  D --> E{"Delivery choice"}
  E --> F["Email via SMTP"]
  E --> G["HTTP webhook"]
~~~

## Import in 30 seconds

1. Download **workflow-free-single-url.json**. In n8n, open a new workflow and choose **… → Import from File**.
2. In **Configuration**, set your public HTTPS page, full Chat Completions URL and model, plus your destination. Use a page that exposes text in raw HTML. Redirects stay disabled, so enter the final HTTPS URL.
3. Attach a **Header Auth** credential to **Summarize page with LLM**. Set the header name to Authorization and its value to **Bearer YOUR_OPENAI_API_KEY**. For email, set **delivery** to **email**, fill **fromEmail** and **toEmail**, enable **Email digest**, and attach an SMTP credential to it. Keep the default **webhook** setting and fill **webhookUrl** for JSON delivery instead.
4. Use **Execute workflow** and check your inbox or webhook receiver. Then publish for the six-hour schedule. Editing credentials and testing take additional time.

Webhook payload fields are **url**, **summary** and **observed_at** (ISO 8601). Use your own test receiver. Restrict workflow editing to trusted operators and keep configured destination URLs private.

## Free and Pro

| Feature | Free | Pro · $29 one time |
| --- | --- | --- |
| Watch list | One URL in Configuration | 20+ URLs from Google Sheets, up to 60 per workflow |
| Model calls | One summary per successful fetch | Changed pages only, after the first baseline |
| Change history | Current digest | Before/after lines in Sheets and Notion |
| Delivery | SMTP email or one webhook | Slack blocks for high-priority changes |
| Invoice add-on | — | Included in the $39 two-workflow bundle |

**Get the Pro Pack ($29 one-time · $39 two-workflow bundle)**  
👉 [**Pro Checkout (USDT/USDC) & Card Early-Access Waitlist**](https://xuj43761-coder.github.io/n8n-ai-competitor-pricing-monitor/?utm_source=github&utm_medium=readme)

Planned checkout options are USDT/USDC and a **Card Early Access Waitlist**. A waitlist signup records interest and does not charge a card. Order directly via USDT/USDC or join the Card Early-Access Waitlist on the Pro page above.

The 85% figure on the canvas illustrates a cycle where 85 of 100 otherwise comparable model calls are skipped. Actual token and cost savings depend on how often pages change, prompt length and model pricing.

This workflow compares readable source text. Login screens, JavaScript-rendered views and pages that prohibit automated access are outside its scope. Use a public feed when available. Model or hosting usage may be billed by your provider.

[MIT License](LICENSE) · [n8n import guide](https://docs.n8n.io/workflows/export-import/)
