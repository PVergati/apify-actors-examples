# Bulk URL Status & Redirect Checker: Find Broken Links

You have a list of URLs, after a site migration, before a campaign or from a link audit, and you need to know which ones still work. This tool checks each one and returns the status code, every hop of the redirect chain and the final URL, in the order of your list. For HTML pages it also reads the title, the canonical URL and the robots directives.

**Store page:** [https://apify.com/pierpaolo_v80/bulk-url-status-checker](https://apify.com/pierpaolo_v80/bulk-url-status-checker) · **Price:** $0.50 per 1,000 URLs, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "urls": [
    "https://apify.com",
    "http://github.com",
    "https://example.com/missing-page"
  ]
}
```

| Field | What it does |
|---|---|
| `urls` | The URLs to check, one per line. `https://` is added when the scheme is missing. Empty lines and repeated URLs are skipped. |
| `followRedirects` | Follow each redirect to the final destination and record every hop. Off = report only the first response. |
| `checkHtml` | For HTML pages, read the title, the canonical URL and the meta robots tag. Off = headers only. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/bulk-url-status-checker).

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
{"urls": ["https://apify.com", "http://github.com", "https://example.com/missing-page", "http://www.wikipedia.org", "https://www.python.org/doc", "http://docs.python.org/2/", "https://www.w3.org/TR/html5/", "https://www.iana.org/domains/reserved"]}
```

```json
[
  {
    "url": "https://apify.com",
    "finalUrl": "https://apify.com",
    "status": 200,
    "ok": true,
    "redirected": false,
    "redirectCount": 0,
    "redirectChain": [
      {
        "url": "https://apify.com",
        "status": 200
      }
    ],
    "responseTimeMs": 108,
    "contentType": "text/html; charset=utf-8",
    "contentLength": null,
    "title": "Apify: Marketplace of ready-to-run tools for AI",
    "canonical": "https://apify.com",
    "metaRobots": "index,follow",
    "xRobotsTag": null,
    "error": null,
    "checkedAt": "2026-12-04T17:08:02Z"
  },
  {
    "url": "http://github.com",
    "finalUrl": "https://github.com/",
    "status": 200,
    "ok": true,
    "redirected": true,
    "redirectCount": 1,
    "redirectChain": [
      {
        "url": "http://github.com",
        "status": 301
      },
      {
        "url": "https://github.com/",
        "status": 200
      }
    ],
    "responseTimeMs": 58,
    "contentType": "text/html; charset=utf-8",
    "contentLength": null,
    "title": "GitHub · Change is constant. GitHub keeps you ahead. · GitHub · GitHub",
    "canonical": "https://github.com",
    "metaRobots": null,
    "xRobotsTag": null,
    "error": null,
    "checkedAt": "2026-12-04T17:08:02Z"
  },
  {
    "url": "https://example.com/missing-page",
    "finalUrl": "https://example.com/missing-page",
    "status": 404,
    "ok": false,
    "redirected": false,
    "redirectCount": 0,
    "redirectChain": [
      {
        "url": "https://example.com/missing-page",
        "status": 404
      }
    ],
    "responseTimeMs": 49,
    "contentType": "text/html; charset=utf-8",
    "contentLength": null,
    "title": "Example Domain",
    "canonical": null,
    "metaRobots": null,
    "xRobotsTag": null,
    "error": null,
    "checkedAt": "2026-12-04T17:08:02Z"
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **URL checked**: $0.50 per 1,000 ($0.0005 each). One URL checked and its result returned.

## Related

- [Broken Link Checker](../broken-link-checker-site-crawl/): Crawls your site and lists every broken link with the pages to fix.
- [On-Page SEO Audit](../on-page-seo-audit/): A score from 0 to 100 and a list of fixes for every page.
- [Sitemap URL Extractor](../sitemap-url-extractor/): Every page listed in a website's sitemaps, with last-modified dates.
- [All tools in this repository](../README.md#site-checks)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
