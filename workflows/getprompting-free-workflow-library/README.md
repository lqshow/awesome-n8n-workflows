# GetPrompting Free n8n Workflow Library

Eleven small n8n workflows that each take messy input (notes, transcripts, feeds, support tickets) and return a structured draft for a person to review before anyone acts on it. They are part of the [GetPrompting free n8n workflow library](https://getprompting.com/free-n8n-workflow-library/?utm_source=github&utm_medium=referral&utm_campaign=awesome-n8n-lists-2026-12&utm_content=lqshow-readme) and are MIT-licensed.

Each workflow starts from a manual trigger and an editable input node, so you paste in your own material and run it. Setup notes are also in sticky notes inside every workflow.

## Workflows

| Workflow | What it does | Needs | Source |
|---|---|---|---|
| [Daily Action Brief Builder](./001-daily-action-brief-builder.n8n.json) | Turn scattered working notes into a structured daily action brief with priorities, next steps, parked ideas, and a human review note. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-001-daily-action-brief-builder) |
| [Search Intent Blog Outline Builder](./002-search-intent-blog-outline-builder.n8n.json) | Turn a topic, reader, search intent notes, competitor observations, and a unique angle into a structured article outline. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-002-search-intent-blog-outline-builder) |
| [RSS Research Digest](./003-rss-research-digest.n8n.json) | Collect feed items, apply a topic lens, summarize useful updates, identify must-read items, and create a practical research digest. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-003-rss-research-digest) |
| [Prompt Starter Library Builder](./004-prompt-starter-library-builder.n8n.json) | Turn rough tasks and prompt ideas into a categorized, reusable prompt starter library with variables, use cases, and quality notes. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-004-prompt-starter-library-builder) |
| [YouTube Transcript Cleaner](./005-youtube-transcript-cleaner.n8n.json) | Clean a rough transcript while preserving its meaning, then extract useful takeaways, review flags, and repurposing ideas. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-005-youtube-transcript-cleaner) |
| [SOP Generator](./006-sop-generator.n8n.json) | Turn rough process notes into a structured standard operating procedure with steps, prerequisites, quality checks, risks, and completion criteria. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-006-sop-generator) |
| [Research Collector](./007-research-collector.n8n.json) | Organize research material into sources, themes, findings, assumptions, follow-up questions, next actions, and tags. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-007-research-collector) |
| [Social Post Generator](./008-social-post-generator.n8n.json) | Turn one source idea into platform-specific drafts, hooks, calls to action, hashtag ideas, thread concepts, carousel outlines, and review notes. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-008-social-post-generator) |
| [Professional Email Builder](./009-professional-email-builder.n8n.json) | Turn bullet points and recipient context into subject options, primary and alternate drafts, a follow-up draft, boundaries, and review flags. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-009-professional-email-builder) |
| [Markdown Knowledge Base Builder](./010-markdown-knowledge-base-builder.n8n.json) | Turn scattered notes into Markdown-ready knowledge content with frontmatter, folder suggestions, internal-link ideas, decisions, tasks, questions, and cleanup notes. | Ollama, Google Docs | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-010-markdown-knowledge-base-builder) |
| [AI Support Ticket Triage](./011-ai-support-ticket-triage.n8n.json) | Turn messy support tickets into a structured, human-reviewed triage brief. | Ollama | [Repo, README and screenshots](https://github.com/michaelstables/GP-WF-011-ai-support-ticket-triage) |

## Requirements

- n8n (all eleven were run end to end on n8n 3.5.4 on 2026-12-08)
- [Ollama](https://ollama.com/) running locally. The files use `llama3.1:8b`; pull it, or change the model in the Ollama Chat Model node
- A Google Docs credential in n8n for the "Create Google Doc" and "Write Google Doc" nodes (every workflow except AI Support Ticket Triage, which returns its result in n8n)
- No API keys or credentials are stored in the files

## How to use one

1. In n8n, choose **Import from file** and pick a `.n8n.json` file from this folder.
2. Connect your Ollama and Google Docs credentials to the nodes that need them.
3. Edit the sample input in the input node, then run the workflow manually.
4. Treat the result as a draft: read it, including any review notes, before using it.

## Screenshots and tutorials

Each source repository has a README with screenshots of the workflow, a sample input and the saved output. A twelfth workflow in the library, an SEO keyword research kit, needs paid DataForSEO and OpenRouter accounts and is not included here; see [GP-WF-012](https://github.com/michaelstables/GP-WF-012-paid-api-seo-keyword-research).

## Dependencies

n8n, Ollama with `llama3.1:8b`, and Google Docs access. License: MIT, see [LICENSE](./LICENSE).
