# Website to Markdown Crawler for RAG, LLMs and Chatbots

RAG pipelines and chatbots need the text of a website without menus, footers and cookie banners. Give a website or a documentation section and get clean Markdown for every page, with headings, lists, tables, code blocks and links kept.

**Store page:** [https://apify.com/pierpaolo_v80/website-to-markdown](https://apify.com/pierpaolo_v80/website-to-markdown) · **Price:** $1.80 per 1,000 pages until 31 Mar 2027, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "startUrls": [
    "https://docs.python.org/3/tutorial/"
  ],
  "maxPages": 3
}
```

| Field | What it does |
|---|---|
| `startUrls` | The addresses to start from, one per line: a site, a section or single pages. Required. |
| `maxPages` | The most pages saved for each start address (default 100, up to 10,000). Pages that could not be read do not count. |
| `crawlScope` | `path` (default): pages whose path starts with the folder of the start address, so `https://example.com/docs/intro` covers everything under `/docs/`. `site`: every page on the same host name, with or without `www`. `single`: only the start addresses, no links followed. |
| `chunkSize` | `0` (default): one item per page. Otherwise each page is split into items of at most this many characters. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/website-to-markdown).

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
{"startUrls": ["https://docs.python.org/3/tutorial/"], "maxPages": 5}
```

```json
[
  {
    "url": "https://docs.python.org/3/tutorial/",
    "loadedUrl": "https://docs.python.org/3/tutorial/",
    "status": "ok",
    "httpStatus": 200,
    "title": "The Python Tutorial — Python 3.15.2 documentation",
    "description": "Python is an easy to learn, powerful programming language. It has efficient high-level data structures and a simple but effective approach to object-oriented...",
    "language": "en",
    "markdown": "# The Python Tutorial\n\nTip\n\nThis tutorial is designed for *programmers* that are new to the Python language, **not** *beginners* who are new to programming....",
    "characters": 17163,
    "words": 1031,
    "tokensEstimate": 4290,
    "contentHash": "65711bc64ba8645798c7e7e73db977e1e3b07603a22f18de6b46719f0b8b814a",
    "depth": 0,
    "foundVia": "start",
    "chunkIndex": null,
    "chunkTotal": null,
    "headingPath": null,
    "fetchedAt": "2026-12-04T17:05:57Z",
    "error": null
  },
  {
    "url": "https://docs.python.org/3/tutorial/appetite.html",
    "loadedUrl": "https://docs.python.org/3/tutorial/appetite.html",
    "status": "ok",
    "httpStatus": 200,
    "title": "1. Whetting Your Appetite — Python 3.15.2 documentation",
    "description": "If you do much work on computers, eventually you find that there’s some task you’d like to automate. For example, you may wish to perform a search-and-replac...",
    "language": "en",
    "markdown": "# 1. Whetting Your Appetite\n\nIf you do much work on computers, eventually you find that there’s some task you’d like to automate. For example, you may wish t...",
    "characters": 4425,
    "words": 738,
    "tokensEstimate": 1106,
    "contentHash": "b82c9cca13a07a3cbbfdbf293eadd50ddc0f672a0bc99176c6f81886dd901976",
    "depth": 1,
    "foundVia": "link",
    "chunkIndex": null,
    "chunkTotal": null,
    "headingPath": null,
    "fetchedAt": "2026-12-04T17:05:58Z",
    "error": null
  },
  {
    "url": "https://docs.python.org/3/tutorial/interpreter.html",
    "loadedUrl": "https://docs.python.org/3/tutorial/interpreter.html",
    "status": "ok",
    "httpStatus": 200,
    "title": "2. Using the Python Interpreter — Python 3.15.2 documentation",
    "description": "Invoking the Interpreter: The Python interpreter is usually installed as/usr/local/bin/python3.15 on those machines where it is available; putting/usr/local/...",
    "language": "en",
    "markdown": "# 2. Using the Python Interpreter\n\n## 2.1. Invoking the Interpreter\n\nThe Python interpreter is usually installed as `/usr/local/bin/python3.15` on those mach...",
    "characters": 6777,
    "words": 962,
    "tokensEstimate": 1694,
    "contentHash": "433ac6edb277224aebb508ee83f080e0a9a393e4ffca54eb2844aebfce182f94",
    "depth": 1,
    "foundVia": "link",
    "chunkIndex": null,
    "chunkTotal": null,
    "headingPath": null,
    "fetchedAt": "2026-12-04T17:05:58Z",
    "error": null
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Page saved**: $1.80 per 1,000 ($0.0018 each) until 31 March 2027, launch price; $2 per 1,000 from 1 April 2027. One page saved as Markdown; pages that could not be read, duplicates and the extra rows of a page split into chunks are free.

## Related

- [URL to Markdown](../url-to-markdown/): Clean Markdown for every URL in your list, for AI agents and RAG.
- [PDF to Markdown](../pdf-to-markdown/): PDF links in, clean Markdown and text out, with OCR for scans.
- [All tools in this repository](../README.md#markdown)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
