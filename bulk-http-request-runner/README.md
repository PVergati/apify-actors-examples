# HTTP Request Runner: Bulk API Calls, Pagination, Free Errors

Calling an API for a long list of URLs means writing the same loop, retries and pagination every time. Give a list of URLs or API endpoints and get one row per response: status, parsed JSON body and the fields you asked for as flat columns.

**Store page:** [https://apify.com/pierpaolo_v80/bulk-http-request-runner](https://apify.com/pierpaolo_v80/bulk-http-request-runner) · **Price:** $0.70 per 1,000 responses, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "urls": [
    "https://api.apify.com/v2/store?limit=2",
    "https://registry.npmjs.org/apify/latest"
  ]
}
```

| Field | What it does |
|---|---|
| `urls` | URLs to call. `https://` is added when missing; a URL listed twice is called twice. |
| `requests` | Objects with `url` and optional `method`, `headers`, `params`, `data`, `lookupKey`, `label`; their values win over the shared ones. |
| `extract` | Output name → path, as in `{"ids": "data.items[*].id"}`: dots for keys, `[n]` for one element, `[*]` for all. A missing path gives `null`. |
| `nextUrlPath` | Path in the body to the URL of the next page, as in `paging.next`. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/bulk-http-request-runner).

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
{"urls": ["https://api.apify.com/v2/store?limit=2", "https://registry.npmjs.org/apify/latest", "https://pokeapi.co/api/v2/pokemon/ditto", "https://api.github.com/repos/apify/crawlee", "https://hacker-news.firebaseio.com/v0/item/8863.json", "https://www.iana.org/domains/reserved", "https://example.com/missing-page"]}
```

```json
[
  {
    "requestIndex": 0,
    "lookupKey": null,
    "label": null,
    "requestedUrl": "https://api.apify.com/v2/store?limit=2",
    "finalUrl": "https://api.apify.com/v2/store?limit=2",
    "method": "GET",
    "page": 1,
    "statusCode": 200,
    "ok": true,
    "body": {
      "data": {
        "total": 128399,
        "count": 2,
        "offset": 0,
        "limit": 2,
        "desc": false,
        "items": [
          "{...}",
          "{...}"
        ]
      }
    },
    "bodyEncoding": "json",
    "bodyBytes": 20528,
    "bodyTruncated": false,
    "contentType": "application/json; charset=utf-8",
    "responseHeaders": {
      "date": "Fri, 04 Dec 2026 18:24:29 GMT",
      "content-type": "application/json; charset=utf-8",
      "transfer-encoding": "chunked",
      "connection": "keep-alive",
      "cache-control": "no-cache, no-store, must-revalidate",
      "pragma": "no-cache"
    },
    "extracted": null,
    "changed": null,
    "durationMs": 56,
    "attempts": 1,
    "redirectCount": 0,
    "errorType": null,
    "errorMessage": null,
    "fetchedAt": "2026-12-04T18:24:29Z"
  },
  {
    "requestIndex": 1,
    "lookupKey": null,
    "label": null,
    "requestedUrl": "https://registry.npmjs.org/apify/latest",
    "finalUrl": "https://registry.npmjs.org/apify/latest",
    "method": "GET",
    "page": 1,
    "statusCode": 200,
    "ok": true,
    "body": {
      "bugs": {
        "url": "https://github.com/apify/apify-sdk-js/issues"
      },
      "dist": {
        "shasum": "f7ad81ed7a663dcb19cdac930c0cfe4b42e6dd4f",
        "tarball": "https://registry.npmjs.org/apify/-/apify-4.0.0.tgz",
        "fileCount": 47,
        "integrity": "sha512-5Kocn73DYCGQXRU6VvzUMasjb9/WU8dZb7LomrcCKHAmNWozT15rdCxGpprYNqh3agFvmv1hSe+mw4R8qDAvEQ==",
        "signatures": [
          "{...}",
          "{...}"
        ],
        "attestations": "{...}"
      },
      "main": "./dist/index.js",
      "name": "apify",
      "type": "module",
      "types": "./dist/index.d.ts"
    },
    "bodyEncoding": "json",
    "bodyBytes": 4472,
    "bodyTruncated": false,
    "contentType": "application/json",
    "responseHeaders": {
      "date": "Fri, 04 Dec 2026 18:24:29 GMT",
      "content-type": "application/json",
      "transfer-encoding": "chunked",
      "connection": "keep-alive",
      "cf-ray": "a64cd92a4d9990f9-IAD",
      "cf-cache-status": "DYNAMIC"
    },
    "extracted": null,
    "changed": null,
    "durationMs": 159,
    "attempts": 1,
    "redirectCount": 0,
    "errorType": null,
    "errorMessage": null,
    "fetchedAt": "2026-12-04T18:24:29Z"
  },
  {
    "requestIndex": 2,
    "lookupKey": null,
    "label": null,
    "requestedUrl": "https://pokeapi.co/api/v2/pokemon/ditto",
    "finalUrl": "https://pokeapi.co/api/v2/pokemon/ditto",
    "method": "GET",
    "page": 1,
    "statusCode": 200,
    "ok": true,
    "body": {
      "id": 132,
      "name": "ditto",
      "base_experience": 101,
      "height": 3,
      "is_default": true,
      "order": 214
    },
    "bodyEncoding": "json",
    "bodyBytes": 40261,
    "bodyTruncated": false,
    "contentType": "application/json; charset=utf-8",
    "responseHeaders": {
      "date": "Fri, 04 Dec 2026 18:24:29 GMT",
      "content-type": "application/json; charset=utf-8",
      "content-length": "3044",
      "connection": "keep-alive",
      "access-control-allow-origin": "*",
      "access-control-expose-headers": "X-PokeAPI-Hash,X-PokeAPI-Deploy-Date"
    },
    "extracted": null,
    "changed": null,
    "durationMs": 45,
    "attempts": 1,
    "redirectCount": 0,
    "errorType": null,
    "errorMessage": null,
    "fetchedAt": "2026-12-04T18:24:29Z"
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Successful response**: $0.70 per 1,000 ($0.0007 each). One response with a 2xx status saved to the dataset. Failed requests (HTTP errors, timeouts, blocked URLs) and unchanged responses are free.

## Related

- [RSS Feed Reader](../rss-feed-reader-new-items/): RSS, Atom and JSON feeds as one clean table, only the new items on a schedule.
- [Bulk File Downloader](../bulk-file-downloader-zip/): A list of file URLs in, ZIP archives with clean file names out.
- [Merge & Dedup Datasets](../dataset-merge-dedupe/): Merge datasets and files, remove duplicates, keep only new rows.
- [All tools in this repository](../README.md#files-data)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
