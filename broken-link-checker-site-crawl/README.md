# Broken Link Checker: Crawl a Site, Find 404s & Dead Links

Broken links hurt visitors and search rankings, and the slow part is finding the page that carries them. Give this tool your site: it reads the pages, checks every link once and tells you which ones are broken, why, and on which pages to fix them.

**Store page:** [https://apify.com/pierpaolo_v80/broken-link-checker-site-crawl](https://apify.com/pierpaolo_v80/broken-link-checker-site-crawl) · **Price:** $0.50 per 1,000 links, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "startUrls": [
    "https://quotes.toscrape.com/"
  ],
  "maxPages": 3,
  "report": "all"
}
```

| Field | What it does |
|---|---|
| `startUrls` | Where the crawl starts. It stays on the same host (with or without `www`) and under the same path. |
| `maxPages` | Pages read to collect links, up to 20,000. Pages beyond the limit are still checked as links. |
| `report` | `broken`: only broken links. `problems`: broken, blocked and redirected. `all`: every link checked. |
| `checkExternal` | Check also the links to other sites. |
| `checkResources` | Check also images, scripts, stylesheets, icons, media files and iframes. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/broken-link-checker-site-crawl).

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
{"startUrls": ["https://the-internet.herokuapp.com/"], "maxPages": 60, "checkResources": true}
```

```json
[
  {
    "url": "https://the-internet.herokuapp.com/about/",
    "verdict": "broken",
    "statusCode": 404,
    "error": "404 Not Found",
    "isInternal": true,
    "linkType": "a",
    "foundOn": "https://the-internet.herokuapp.com/disappearing_elements",
    "foundOnCount": 1,
    "foundOnPages": [
      "https://the-internet.herokuapp.com/disappearing_elements"
    ],
    "linkText": "About",
    "finalUrl": "https://the-internet.herokuapp.com/about/",
    "redirectChain": [],
    "redirectCount": 0,
    "trivialRedirect": false,
    "method": "GET",
    "durationMs": 33,
    "depth": 1,
    "checkedAt": "2026-12-05T06:30:51Z"
  },
  {
    "url": "https://the-internet.herokuapp.com/asdf.jpg",
    "verdict": "broken",
    "statusCode": 404,
    "error": "404 Not Found",
    "isInternal": true,
    "linkType": "image",
    "foundOn": "https://the-internet.herokuapp.com/broken_images",
    "foundOnCount": 1,
    "foundOnPages": [
      "https://the-internet.herokuapp.com/broken_images"
    ],
    "linkText": null,
    "finalUrl": "https://the-internet.herokuapp.com/asdf.jpg",
    "redirectChain": [],
    "redirectCount": 0,
    "trivialRedirect": false,
    "method": "GET",
    "durationMs": 24,
    "depth": 1,
    "checkedAt": "2026-12-05T06:30:24Z"
  },
  {
    "url": "https://the-internet.herokuapp.com/contact-us/",
    "verdict": "broken",
    "statusCode": 404,
    "error": "404 Not Found",
    "isInternal": true,
    "linkType": "a",
    "foundOn": "https://the-internet.herokuapp.com/disappearing_elements",
    "foundOnCount": 1,
    "foundOnPages": [
      "https://the-internet.herokuapp.com/disappearing_elements"
    ],
    "linkText": "Contact Us",
    "finalUrl": "https://the-internet.herokuapp.com/contact-us/",
    "redirectChain": [],
    "redirectCount": 0,
    "trivialRedirect": false,
    "method": "GET",
    "durationMs": 32,
    "depth": 1,
    "checkedAt": "2026-12-05T06:30:51Z"
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Link checked**: $0.50 per 1,000 ($0.0005 each). One distinct link or page checked.

## Related

- [Bulk URL Status & Redirect Checker](../bulk-url-status-checker/): Status code, redirect chain and final URL for every link in your list.
- [On-Page SEO Audit](../on-page-seo-audit/): A score from 0 to 100 and a list of fixes for every page.
- [Sitemap URL Extractor](../sitemap-url-extractor/): Every page listed in a website's sitemaps, with last-modified dates.
- [All tools in this repository](../README.md#site-checks)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
