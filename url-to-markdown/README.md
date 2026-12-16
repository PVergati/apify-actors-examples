# URL to Markdown: Bulk Page Fetch for AI Agents and RAG

AI agents and RAG pipelines need clean text from specific pages, not raw HTML. Give a list of web addresses and get one row of Markdown per address, in the order you gave them, without menus, footers, cookie banners and scripts.

**Store page:** [https://apify.com/pierpaolo_v80/url-to-markdown](https://apify.com/pierpaolo_v80/url-to-markdown) · **Price:** $0.80 per 1,000 pages until 31 Mar 2027, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "urls": [
    "https://docs.python.org/3/tutorial/introduction.html",
    "https://www.iana.org/help/example-domains"
  ]
}
```

| Field | What it does |
|---|---|
| `urls` | The pages to read, one address per line, up to 10,000. `https://` is added when missing; an address that comes twice is read once. Required. |
| `mainContentOnly` | Keep the main content and drop navigation, header, footer, sidebars, cookie banners and the list of contents that repeats the headings (default on). |
| `chunkSize` | `0` (default): one row per page. Otherwise each page is split into rows of at most this many characters. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/url-to-markdown).

## Run it

Set your token once ([how to get it](../README.md#get-an-apify-api-token)):

```bash
export APIFY_TOKEN=<your Apify API token>
```

| Language | Command | File |
|---|---|---|
| Python 3.11+ | `pip install "apify-client>=3"` then `python run.py` | [run.py](run.py) |
| Node.js | `npm install apify-client` then `node run.mjs` | [run.mjs](run.mjs) |
| curl | `./run.sh` | [run.sh](run.sh) |
| n8n | Import the workflow, then pick your Apify credential | [n8n-workflow.json](n8n-workflow.json) |

Every example caps the run at $0.05 (`max_total_charge_usd` in Python, `maxTotalChargeUsd` in JavaScript and in the API URL). Raise it when you run real jobs.

**n8n:** in n8n choose *Import from File* and pick `n8n-workflow.json`. Create a *Header Auth* credential named `Apify API token` with Name `Authorization` and Value `Bearer <your token>`, select it in the HTTP Request node, then run the workflow. Each result row becomes one n8n item.

## Sample output

The first 3 rows of a real run, with long values shortened. Input of that run:

```json
{"urls": ["https://docs.python.org/3/tutorial/introduction.html", "https://www.iana.org/help/example-domains", "https://docs.python.org/3/library/json.html", "https://www.sitemaps.org/protocol.html", "https://www.rfc-editor.org/rfc/rfc9110.html", "https://www.w3.org/TR/WCAG22/"]}
```

```json
[
  {
    "url": "https://docs.python.org/3/tutorial/introduction.html",
    "loadedUrl": "https://docs.python.org/3/tutorial/introduction.html",
    "status": "ok",
    "httpStatus": 200,
    "title": "3. An Informal Introduction to Python — Python 3.15.2 documentation",
    "description": "In the following examples, input and output are distinguished by the presence or absence of prompts (>>> and …): to repeat the example, you must type everyth...",
    "language": "en",
    "canonicalUrl": "https://docs.python.org/3/tutorial/introduction.html",
    "siteName": "Python documentation",
    "publishedAt": null,
    "modifiedAt": null,
    "image": "https://docs.python.org/3.15/_images/social_previews/summary_tutorial_introduction_dca1cd17.png",
    "markdown": "# 3. An Informal Introduction to Python\n\nIn the following examples, input and output are distinguished by the presence or absence of prompts ([>>>](https://d...",
    "characters": 19774,
    "words": 3050,
    "tokensEstimate": 4943,
    "contentHash": "3288533c03610cf7dac9d6a75c77b692b78b8f297db24d0641add8e284bcbfee",
    "chunkIndex": null,
    "chunkTotal": null,
    "headingPath": null,
    "fetchedAt": "2026-12-04T17:08:10Z",
    "responseMs": 14,
    "error": null
  },
  {
    "url": "https://www.iana.org/help/example-domains",
    "loadedUrl": "https://www.iana.org/help/example-domains",
    "status": "ok",
    "httpStatus": 200,
    "title": "Example Domains",
    "description": null,
    "language": null,
    "canonicalUrl": null,
    "siteName": null,
    "publishedAt": null,
    "modifiedAt": "2026-09-27",
    "image": null,
    "markdown": "# Example Domains\n\nA number of domains such as `example.com` and `example.org` are maintained for documentation purposes. These domains may be used as illust...",
    "characters": 880,
    "words": 118,
    "tokensEstimate": 220,
    "contentHash": "2064ee20f2d29c3516dde5bb69739ecfa589407773a37806f1a1097a03c0c897",
    "chunkIndex": null,
    "chunkTotal": null,
    "headingPath": null,
    "fetchedAt": "2026-12-04T17:08:10Z",
    "responseMs": 37,
    "error": null
  },
  {
    "url": "https://docs.python.org/3/library/json.html",
    "loadedUrl": "https://docs.python.org/3/library/json.html",
    "status": "ok",
    "httpStatus": 200,
    "title": "json — JSON encoder and decoder — Python 3.15.2 documentation",
    "description": "Source code: Lib/json/__init__.py JSON (JavaScript Object Notation), specified by RFC 7159(which obsoletes RFC 4627) and by ECMA-404, is a lightweight data i...",
    "language": "en",
    "canonicalUrl": "https://docs.python.org/3/library/json.html",
    "siteName": "Python documentation",
    "publishedAt": null,
    "modifiedAt": null,
    "image": "https://docs.python.org/3.15/_images/social_previews/summary_library_json_0fabf18f.png",
    "markdown": "# `json` — JSON encoder and decoder\n\n**Source code:** [Lib/json/__init__.py](https://github.com/python/cpython/tree/3.15/Lib/json/__init__.py)\n\n---\n\n[JSON (J...",
    "characters": 32388,
    "words": 3904,
    "tokensEstimate": 8097,
    "contentHash": "b35df41dab871d3dd9a8a011a6f445e5a6b9bf8d3c09350d29dbe798ae5ea3c0",
    "chunkIndex": null,
    "chunkTotal": null,
    "headingPath": null,
    "fetchedAt": "2026-12-04T17:08:11Z",
    "responseMs": 592,
    "error": null
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Page converted**: $0.80 per 1,000 ($0.0008 each) until 31 March 2027, launch price; $1 per 1,000 from 1 April 2027. One page returned as Markdown; pages that could not be read and the extra rows of a page split into chunks are free.

## Related

- [Website to Markdown Crawler](../website-to-markdown/): A whole website or docs section as clean Markdown for RAG and chatbots.
- [PDF to Markdown](../pdf-to-markdown/): PDF links in, clean Markdown and text out, with OCR for scans.
- [All tools in this repository](../README.md#markdown)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
