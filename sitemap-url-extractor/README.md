# Sitemap URL Extractor: List All Pages of a Website

To audit, crawl or monitor a site you first need the list of its pages. Give a website and get every URL listed in its sitemaps, with last-modified dates: you do not need to know where the sitemap is.

**Store page:** [https://apify.com/pierpaolo_v80/sitemap-url-extractor](https://apify.com/pierpaolo_v80/sitemap-url-extractor) · **Price:** $0.30 per 1,000 URLs, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "websites": [
    "https://www.sitemaps.org"
  ],
  "maxUrls": 100
}
```

| Field | What it does |
|---|---|
| `websites` | Required. One entry per line: a website (`https://example.com` or `example.com`) or the address of a sitemap ending in `.xml`, `.xml.gz` or `.txt`. |
| `maxUrls` | Stop after N URLs in total, across all websites. |
| `includePattern` | Regular expression. Keep only the URLs that match it. |
| `modifiedAfter` | Date as `YYYY-MM-DD`. Keep only URLs whose `lastmod` is on or after it. URLs without `lastmod` are dropped when this filter is set. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/sitemap-url-extractor).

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
{"websites": ["https://www.sitemaps.org"], "maxUrls": 200}
```

```json
[
  {
    "url": "https://www.sitemaps.org/",
    "lastmod": "2016-11-21",
    "changefreq": null,
    "priority": null,
    "sitemap": "https://www.sitemaps.org/sitemap.xml",
    "website": "https://www.sitemaps.org",
    "imageCount": 0
  },
  {
    "url": "https://www.sitemaps.org/protocol.html",
    "lastmod": "2022-12-15",
    "changefreq": null,
    "priority": null,
    "sitemap": "https://www.sitemaps.org/sitemap.xml",
    "website": "https://www.sitemaps.org",
    "imageCount": 0
  },
  {
    "url": "https://www.sitemaps.org/faq.html",
    "lastmod": "2016-11-21",
    "changefreq": null,
    "priority": null,
    "sitemap": "https://www.sitemaps.org/sitemap.xml",
    "website": "https://www.sitemaps.org",
    "imageCount": 0
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **URL**: $0.30 per 1,000 ($0.0003 each). One page URL returned.

## Related

- [Bulk URL Status & Redirect Checker](../bulk-url-status-checker/): Status code, redirect chain and final URL for every link in your list.
- [Broken Link Checker](../broken-link-checker-site-crawl/): Crawls your site and lists every broken link with the pages to fix.
- [On-Page SEO Audit](../on-page-seo-audit/): A score from 0 to 100 and a list of fixes for every page.
- [All tools in this repository](../README.md#site-checks)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
