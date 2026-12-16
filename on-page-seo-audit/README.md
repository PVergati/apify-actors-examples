# On-Page SEO Audit Tool: Bulk Checker with Scores and Fixes

Checking titles, descriptions, headings and canonicals page by page does not scale. Give a list of URLs and get, for every page, a score from 0 to 100 and its issues in order of severity, each with a one-sentence fix: one row per page, ready for a report or a spreadsheet.

**Store page:** [https://apify.com/pierpaolo_v80/on-page-seo-audit](https://apify.com/pierpaolo_v80/on-page-seo-audit) · **Price:** $5 per 1,000 pages, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "urls": [
    "https://apify.com",
    "https://www.python.org",
    "https://example.com"
  ]
}
```

| Field | What it does |
|---|---|
| `urls` | The pages to audit. `https://` is added when the scheme is missing, spaces are trimmed, duplicates are audited once. Required. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/on-page-seo-audit).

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
{"urls": ["https://apify.com", "https://www.python.org", "https://example.com", "https://www.w3.org", "https://www.iana.org", "https://www.sitemaps.org"]}
```

```json
[
  {
    "url": "https://apify.com",
    "finalUrl": "https://apify.com",
    "status": 200,
    "score": 100,
    "issues": [],
    "title": "Apify: Marketplace of ready-to-run tools for AI",
    "titleLength": 47,
    "metaDescription": "Thousands of tools to automate your business. Get real-time web data, track competitors, generate leads, and integrate your apps and AI agents.",
    "metaDescriptionLength": 143,
    "h1": [
      "Apify is the largest marketplace of trusted tools for AI. Get real-time web data, track competitors, generate leads, monitor social media, and integrate your..."
    ],
    "h1Count": 1,
    "headingCounts": {
      "h2": 11,
      "h3": 20,
      "h4": 3,
      "h5": 0,
      "h6": 0
    },
    "canonical": "https://apify.com",
    "canonicalIsSelf": true,
    "metaRobots": "index,follow",
    "noindex": false,
    "lang": "en",
    "hasViewport": true,
    "charset": "utf-8",
    "openGraph": {
      "title": "Apify: Marketplace of ready-to-run tools for AI",
      "description": "Thousands of tools to automate your business. Get real-time web data, track competitors, generate leads, and integrate your apps and AI agents.",
      "image": "https://apify.com/og-image?title=Thousands+of+tools%0Afor+your+AI",
      "type": "website"
    },
    "twitterCard": "summary_large_image",
    "hreflang": [],
    "structuredDataTypes": [
      "Organization",
      "WebSite",
      "SoftwareApplication"
    ],
    "imageCount": 78,
    "imagesMissingAlt": 0,
    "internalLinks": 80,
    "externalLinks": 59,
    "nofollowLinks": 20,
    "wordCount": 1578,
    "htmlSizeBytes": 527116,
    "responseTimeMs": 140,
    "https": true,
    "error": null,
    "auditedAt": "2026-12-04T17:08:07Z"
  },
  {
    "url": "https://www.python.org",
    "finalUrl": "https://www.python.org",
    "status": 200,
    "score": 80,
    "issues": [
      {
        "code": "multiple_h1",
        "severity": "medium",
        "message": "The page has 5 <h1> headings.",
        "fix": "Keep a single <h1> and turn the others into <h2> or lower headings."
      },
      {
        "code": "missing_canonical",
        "severity": "medium",
        "message": "The page has no canonical link.",
        "fix": "Add <link rel=\"canonical\"> with the preferred address of the page."
      },
      {
        "code": "title_too_short",
        "severity": "low",
        "message": "The title is 21 characters long; fewer than 30 leaves room unused.",
        "fix": "Extend the title to at least 30 characters with words people search for."
      }
    ],
    "title": "Welcome to Python.org",
    "titleLength": 21,
    "metaDescription": "The official home of the Python Programming Language",
    "metaDescriptionLength": 52,
    "h1": [
      "Functions Defined",
      "All the Flow You’d Expect",
      "Compound Data Types"
    ],
    "h1Count": 5,
    "headingCounts": {
      "h2": 9,
      "h3": 0,
      "h4": 0,
      "h5": 0,
      "h6": 0
    },
    "canonical": null,
    "canonicalIsSelf": null,
    "metaRobots": null,
    "noindex": false,
    "lang": "en",
    "hasViewport": true,
    "charset": "utf-8",
    "openGraph": {
      "title": "Welcome to Python.org",
      "description": "The official home of the Python Programming Language",
      "image": "https://www.python.org/static/opengraph-icon-200x200.png",
      "type": "website"
    },
    "twitterCard": null,
    "hreflang": [],
    "structuredDataTypes": [
      "WebSite"
    ],
    "imageCount": 1,
    "imagesMissingAlt": 0,
    "internalLinks": 126,
    "externalLinks": 79,
    "nofollowLinks": 0,
    "wordCount": 987,
    "htmlSizeBytes": 52847,
    "responseTimeMs": 38,
    "https": true,
    "error": null,
    "auditedAt": "2026-12-04T17:08:06Z"
  },
  {
    "url": "https://example.com",
    "finalUrl": "https://example.com",
    "status": 200,
    "score": 47,
    "issues": [
      {
        "code": "missing_meta_description",
        "severity": "high",
        "message": "The page has no meta description.",
        "fix": "Add a meta description of 70 to 160 characters that says what the page offers."
      },
      {
        "code": "missing_h1",
        "severity": "high",
        "message": "The page has no <h1> heading.",
        "fix": "Add one <h1> that states the topic of the page."
      },
      {
        "code": "missing_canonical",
        "severity": "medium",
        "message": "The page has no canonical link.",
        "fix": "Add <link rel=\"canonical\"> with the preferred address of the page."
      }
    ],
    "title": "Example Domain",
    "titleLength": 14,
    "metaDescription": null,
    "metaDescriptionLength": 0,
    "h1": [],
    "h1Count": 0,
    "headingCounts": {
      "h2": 0,
      "h3": 0,
      "h4": 0,
      "h5": 0,
      "h6": 0
    },
    "canonical": null,
    "canonicalIsSelf": null,
    "metaRobots": null,
    "noindex": false,
    "lang": "en",
    "hasViewport": true,
    "charset": "utf-8",
    "openGraph": {
      "title": null,
      "description": null,
      "image": null,
      "type": null
    },
    "twitterCard": null,
    "hreflang": [],
    "structuredDataTypes": [],
    "imageCount": 0,
    "imagesMissingAlt": 0,
    "internalLinks": 0,
    "externalLinks": 0,
    "nofollowLinks": 0,
    "wordCount": 25,
    "htmlSizeBytes": 577,
    "responseTimeMs": 23,
    "https": true,
    "error": null,
    "auditedAt": "2026-12-04T17:08:06Z"
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Page audited**: $5 per 1,000 ($0.005 each). One page fetched and audited. Pages that cannot be read are not charged.

## Related

- [Bulk URL Status & Redirect Checker](../bulk-url-status-checker/): Status code, redirect chain and final URL for every link in your list.
- [Broken Link Checker](../broken-link-checker-site-crawl/): Crawls your site and lists every broken link with the pages to fix.
- [Sitemap URL Extractor](../sitemap-url-extractor/): Every page listed in a website's sitemaps, with last-modified dates.
- [All tools in this repository](../README.md#site-checks)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
