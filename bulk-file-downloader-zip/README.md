# Bulk File Downloader: URL List to ZIP, Images, PDFs

Downloading hundreds of files from a list of links, with clean names and without duplicates, takes a script you have to write and babysit. Give a list of file addresses and get ZIP archives, single files with clean names and one row per address with the result.

**Store page:** [https://apify.com/pierpaolo_v80/bulk-file-downloader-zip](https://apify.com/pierpaolo_v80/bulk-file-downloader-zip) · **Price:** $2 per 1,000 files, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "urls": [
    "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    "https://www.python.org/static/img/python-logo.png",
    "https://www.gstatic.com/webp/gallery/1.jpg"
  ]
}
```

| Field | What it does |
|---|---|
| `urls` | Addresses of the files. `https://` is added when missing; repeated lines are dropped. |
| `output` | `files`: each file a record with its link. `zip`: archives only. `both`: the two together. |
| `datasetId` | A dataset of your account that holds file addresses, such as the output of a scraper. |
| `allowedTypes` | Keep only these types, for example `image/*`, `application/pdf`, `.csv`. The others are skipped for free. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/bulk-file-downloader-zip).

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
{"urls": ["https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", "https://www.python.org/static/img/python-logo.png", "https://www.gstatic.com/webp/gallery/1.jpg"]}
```

```json
[
  {
    "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    "finalUrl": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    "ok": true,
    "status": "downloaded",
    "statusCode": 200,
    "error": null,
    "fileName": "dummy.pdf",
    "contentType": "application/pdf",
    "sizeBytes": 13264,
    "sha256": "3df79d34abbca99308e79cb94461c1893582604d68329a41fd4bec1885e6adb4",
    "duplicateOf": null,
    "key": "dummy.pdf",
    "fileUrl": "https://api.apify.com/v2/key-value-stores/<storeId>/records/dummy.pdf?signature=<signature>",
    "zipName": "files.zip",
    "zipPath": "dummy.pdf",
    "sourceItemIndex": null,
    "sourceField": null,
    "redirectCount": 0,
    "attempts": 1,
    "durationMs": 48,
    "downloadedAt": "2026-12-05T06:16:21Z"
  },
  {
    "url": "https://www.python.org/static/img/python-logo.png",
    "finalUrl": "https://www.python.org/static/img/python-logo.png",
    "ok": true,
    "status": "downloaded",
    "statusCode": 200,
    "error": null,
    "fileName": "python-logo.png",
    "contentType": "image/png",
    "sizeBytes": 15770,
    "sha256": "9c121e619bfe02eaba582d7080eea46fd53ec0b50717e6794a948fada4ae8f3c",
    "duplicateOf": null,
    "key": "python-logo.png",
    "fileUrl": "https://api.apify.com/v2/key-value-stores/<storeId>/records/python-logo.png?signature=<signature>",
    "zipName": "files.zip",
    "zipPath": "python-logo.png",
    "sourceItemIndex": null,
    "sourceField": null,
    "redirectCount": 0,
    "attempts": 1,
    "durationMs": 36,
    "downloadedAt": "2026-12-05T06:16:21Z"
  },
  {
    "url": "https://www.gstatic.com/webp/gallery/1.jpg",
    "finalUrl": "https://www.gstatic.com/webp/gallery/1.jpg",
    "ok": true,
    "status": "downloaded",
    "statusCode": 200,
    "error": null,
    "fileName": "1.jpg",
    "contentType": "image/jpeg",
    "sizeBytes": 44891,
    "sha256": "ddbdb9cdb5f109c567d2aafd076288cd57187e7a97d94898c72591dbfe28235c",
    "duplicateOf": null,
    "key": "1.jpg",
    "fileUrl": "https://api.apify.com/v2/key-value-stores/<storeId>/records/1.jpg?signature=<signature>",
    "zipName": "files.zip",
    "zipPath": "1.jpg",
    "sourceItemIndex": null,
    "sourceField": null,
    "redirectCount": 0,
    "attempts": 1,
    "durationMs": 37,
    "downloadedAt": "2026-12-05T06:16:21Z"
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **File**: $2 per 1,000 ($0.002 each). One file downloaded and delivered, up to 10 MB.
- **Extra 10 MB**: $2 per 1,000 ($0.002 each). Each further 10 MB of a file larger than 10 MB.

## Related

- [RSS Feed Reader](../rss-feed-reader-new-items/): RSS, Atom and JSON feeds as one clean table, only the new items on a schedule.
- [HTTP Request Runner](../bulk-http-request-runner/): Bulk API calls with pagination and field extraction; failed calls are free.
- [Merge & Dedup Datasets](../dataset-merge-dedupe/): Merge datasets and files, remove duplicates, keep only new rows.
- [All tools in this repository](../README.md#files-data)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
