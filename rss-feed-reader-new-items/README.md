# RSS Feed Reader: RSS, Atom & JSON Feeds, Only New Items

Every feed format is a little different, and a watch needs to remember which items it has already seen. Give feed or site addresses and get one clean row per item, with the same fields for RSS, Atom, RDF and JSON Feed; on a schedule, only the items you have not seen.

**Store page:** [https://apify.com/pierpaolo_v80/rss-feed-reader-new-items](https://apify.com/pierpaolo_v80/rss-feed-reader-new-items) · **Price:** $1 per 1,000 items, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "feeds": [
    "https://blog.apify.com/rss/",
    "https://github.com/apify/crawlee/releases.atom"
  ],
  "maxItemsPerFeed": 3
}
```

| Field | What it does |
|---|---|
| `feeds` | Feed addresses, or site addresses whose feed is to be found. `https://` is added when missing. |
| `maxItemsPerFeed` | At most this many items per feed, the newest; 0 for all. |
| `onlyNew` | Return only items that earlier runs with the same `watchName` did not deliver. |
| `keywords` | Keep items with at least one of these words or phrases in title, summary or content. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/rss-feed-reader-new-items).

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
{"feeds": ["https://blog.apify.com/rss/", "https://github.com/apify/crawlee/releases.atom"], "maxItemsPerFeed": 4, "watchName": "store-image-2026-12-05"}
```

```json
[
  {
    "feedUrl": "https://blog.apify.com/rss/",
    "requestedUrl": "https://blog.apify.com/rss/",
    "feedTitle": "Apify Blog",
    "feedSiteUrl": "https://blog.apify.com/",
    "feedFormat": "rss2",
    "id": "6b12b0b4e722c5000197503a",
    "title": "Apify + HeyReach: keep your LinkedIn signal workflows running",
    "link": "https://blog.apify.com/apify-heyreach/",
    "publishedAt": "2026-12-04T00:00:00Z",
    "updatedAt": null,
    "summary": "Use Apify Store Actors with HeyReach to check who's active on LinkedIn before outreach. Message active leads in HeyReach and email the rest.",
    "contentText": "HeyReach users can now run their LinkedIn signal workflows on Apify. HeyReach rebuilt them on Actors from Apify Store, and you can run them three ways: in Cl...",
    "contentHtml": null,
    "categories": [
      "APIs and integrations",
      "Marketing and lead generation",
      "Social media intelligence"
    ],
    "imageUrl": "https://storage.ghost.io/c/f2/6e/f26ec999-9a90-4aee-a0d4-9b3ca2bb668f/content/images/2026/12/apify-heyreach-feature-2.webp",
    "enclosures": [],
    "durationSecs": null,
    "episode": null,
    "season": null,
    "language": null,
    "isNew": true,
    "fetchedAt": "2026-12-05T06:21:43Z"
  },
  {
    "feedUrl": "https://blog.apify.com/rss/",
    "requestedUrl": "https://blog.apify.com/rss/",
    "feedTitle": "Apify Blog",
    "feedSiteUrl": "https://blog.apify.com/",
    "feedFormat": "rss2",
    "id": "6b112bbe422898000146f990",
    "title": "Run by Apify 2026 keynote: software's next user is an agent",
    "link": "https://blog.apify.com/run-by-apify-2026-keynote/",
    "publishedAt": "2026-12-03T00:00:00Z",
    "updatedAt": null,
    "summary": "Agents can now find, pay for, and run tools on their own. See what it took to get there.",
    "contentText": "📝\nThis is an edited transcript of Jan Čurn's opening keynote at Run by Apify, Apify's flagship conference, held in San Francisco on November 10, 2026. Watch...",
    "contentHtml": null,
    "categories": [
      "Apify updates",
      "AI agents",
      "MCP"
    ],
    "imageUrl": "https://storage.ghost.io/c/f2/6e/f26ec999-9a90-4aee-a0d4-9b3ca2bb668f/content/images/2026/12/run-by-apify-2026-keynote-jan-curn-7.webp",
    "enclosures": [],
    "durationSecs": null,
    "episode": null,
    "season": null,
    "language": null,
    "isNew": true,
    "fetchedAt": "2026-12-05T06:21:43Z"
  },
  {
    "feedUrl": "https://blog.apify.com/rss/",
    "requestedUrl": "https://blog.apify.com/rss/",
    "feedTitle": "Apify Blog",
    "feedSiteUrl": "https://blog.apify.com/",
    "feedFormat": "rss2",
    "id": "6b0d81f40d62570001ea5d2f",
    "title": "Black Friday 2026: Coupons instead of rules",
    "link": "https://blog.apify.com/black-friday-2026-coupons-instead-of-rules/",
    "publishedAt": "2026-11-30T00:00:00Z",
    "updatedAt": null,
    "summary": "The 10th Black Friday analysis by Hlídač shopů (Shop watcher) shows that public discount coupons are now the most common way to artificially inflate discounts.",
    "contentText": "ℹ️\nThis is a translation of our 10th annual analysis of Black Friday's biggest e-commerce campaigns. You can read the original Czech version of this article...",
    "contentHtml": null,
    "categories": [
      "OSINT and public interest",
      "Ecommerce and retail"
    ],
    "imageUrl": "https://storage.ghost.io/c/f2/6e/f26ec999-9a90-4aee-a0d4-9b3ca2bb668f/content/images/2026/11/black-friday-2026-coupons-feature-4.webp",
    "enclosures": [],
    "durationSecs": null,
    "episode": null,
    "season": null,
    "language": null,
    "isNew": true,
    "fetchedAt": "2026-12-05T06:21:43Z"
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Feed item**: $1 per 1,000 ($0.001 each). One feed item returned.

## Related

- [Bulk File Downloader](../bulk-file-downloader-zip/): A list of file URLs in, ZIP archives with clean file names out.
- [HTTP Request Runner](../bulk-http-request-runner/): Bulk API calls with pagination and field extraction; failed calls are free.
- [Merge & Dedup Datasets](../dataset-merge-dedupe/): Merge datasets and files, remove duplicates, keep only new rows.
- [All tools in this repository](../README.md#files-data)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
