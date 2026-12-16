# Merge & Dedup Datasets: Remove Duplicates, Only New Rows

Scraper runs, CSV, JSON and Excel files rarely agree, and the same row often appears more than once. Point this tool at your datasets or files: it merges them, removes the duplicates, applies your filters and returns one dataset, as CSV or Excel too. On a schedule it returns only the rows that are new since the last run.

**Store page:** [https://apify.com/pierpaolo_v80/dataset-merge-dedupe](https://apify.com/pierpaolo_v80/dataset-merge-dedupe) · **Price:** $0.40 per 1,000 rows, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "rows": [
    {
      "url": "https://www.example.com/products/trail-shoe?utm_source=newsletter",
      "name": "Trail Shoe",
      "price": 89.9
    },
    {
      "url": "https://example.com/products/trail-shoe/",
      "name": "Trail Shoe",
      "price": 89.9,
      "stock": 12
    },
    {
      "url": "https://example.com/products/road-shoe",
      "name": "Road Shoe",
      "price": 120
    },
    {
      "url": "HTTPS://EXAMPLE.COM/products/road-shoe#reviews",
      "name": "Road Shoe",
      "price": 115
    },
    {
      "url": "https://example.com/products/rain-jacket?color=blue&size=m",
      "name": "Rain Jacket",
      "price": 64.5
    },
    {
      "url": "https://example.com/products/rain-jacket?size=m&color=blue&gclid=abc123",
      "name": "Rain Jacket",
      "price": 64.5
    }
  ],
  "dedupeFields": [
    "url"
  ]
}
```

| Field | What it does |
|---|---|
| `rows` | Rows written in the input as a JSON list of objects, read last. |
| `dedupeFields` | The fields that identify a row. Two rows with the same values in them are duplicates. Several fields make a combined key; a nested field is written `address.city`. Empty: no duplicates are removed. |
| `datasetIds` | The datasets to read, in this order. Pick them in the form or pass their IDs. They are read, never changed. |
| `fileUrls` | Addresses of CSV, TSV, JSON, JSON Lines (`.jsonl`, `.ndjson`) or Excel (`.xlsx`) files, read after the datasets. The format comes from the extension, then from the content type, then from the content. 200 MB per file. |
| `onlyNew` | Return only the rows no earlier run with the same `memoryName` returned (default off). |
| `exportFormats` | Also save the rows returned as files: `csv`, `xlsx`, `json`, `jsonl`. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/dataset-merge-dedupe).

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
{"rows": [{"url": "https://www.example.com/products/trail-shoe?utm_source=newsletter", "name": "Trail Shoe", "price": 89.9}, {"url": "https://example.com/products/trail-shoe/", "name": "Trail Shoe", "price": 89.9, "stock": 12}, {"url": "https://example.com/products/road-shoe", "name": "Road Shoe", "price": 120}, {"url": "HTTPS://EXAMPLE.COM/products/road-shoe#reviews", "name": "Road Shoe", "price": 115}, {"url": "https://example.com/products/rain-jacket?color=blue&size=m", "name": "Rain Jacket", "price": 64.5}, {"url": "https://example.com/products/rain-jacket?size=m&color=blue&gclid=abc123", "name": "Rain Jacket", "price": 64.5}], "dedupeFields": ["url"]}
```

```json
[
  {
    "url": "https://www.example.com/products/trail-shoe?utm_source=newsletter",
    "name": "Trail Shoe",
    "price": 89.9
  },
  {
    "url": "https://example.com/products/road-shoe",
    "name": "Road Shoe",
    "price": 120
  },
  {
    "url": "https://example.com/products/rain-jacket?color=blue&size=m",
    "name": "Rain Jacket",
    "price": 64.5
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Output row**: $0.40 per 1,000 ($0.0004 each). One row of the result; rows removed as duplicates, filtered out or already returned by an earlier run, and CSV/Excel/JSON files, are free.

## Related

- [RSS Feed Reader](../rss-feed-reader-new-items/): RSS, Atom and JSON feeds as one clean table, only the new items on a schedule.
- [Bulk File Downloader](../bulk-file-downloader-zip/): A list of file URLs in, ZIP archives with clean file names out.
- [HTTP Request Runner](../bulk-http-request-runner/): Bulk API calls with pagination and field extraction; failed calls are free.
- [All tools in this repository](../README.md#files-data)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
