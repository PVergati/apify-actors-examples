# PDF to Markdown & PDF Text Extractor with OCR for RAG

Running headers, page numbers and scanned pages get in the way when you feed PDFs to an LLM or a search index. Give PDF links and get clean Markdown and text: headings and lists kept, headers and page numbers removed, and scanned files read by OCR when you ask for it.

**Store page:** [https://apify.com/pierpaolo_v80/pdf-to-markdown](https://apify.com/pierpaolo_v80/pdf-to-markdown) · **Price:** $4 per 1,000 PDFs, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "urls": [
    "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    "https://bitcoin.org/bitcoin.pdf"
  ]
}
```

| Field | What it does |
|---|---|
| `urls` | Addresses of PDF files, one per line, up to 10,000. `https://` is added when missing; an address that comes twice is read once. |
| `rowPer` | `pdf` (default): one row per document. `page`: one row per page. `chunk`: one row per chunk. With `page` and `chunk`, each row after the first of a document costs $0.00002. |
| `ocr` | `off` (default): only the text the files hold is read. `auto`: pages without text are read by OCR. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/pdf-to-markdown).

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
{"urls": ["https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", "https://bitcoin.org/bitcoin.pdf", "https://www.rfc-editor.org/rfc/rfc9110.pdf", "https://www.irs.gov/pub/irs-pdf/fw9.pdf"]}
```

```json
[
  {
    "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    "finalUrl": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    "status": "ok",
    "error": null,
    "fileName": "dummy.pdf",
    "title": null,
    "author": "Evangelos Vlachogiannis",
    "subject": null,
    "keywords": null,
    "creator": "Writer",
    "producer": "OpenOffice.org 2.1",
    "createdAt": "2007-02-23T17:56:37+02:00",
    "modifiedAt": null,
    "pageCount": 1,
    "pagesExtracted": 1,
    "truncated": false,
    "encrypted": false,
    "scannedPages": 0,
    "ocrPages": 0,
    "sizeBytes": 13264,
    "sha256": "3df79d34abbca99308e79cb94461c1893582604d68329a41fd4bec1885e6adb4",
    "page": null,
    "pageStart": 1,
    "pageEnd": 1,
    "chunkIndex": null,
    "chunkCount": null,
    "heading": null,
    "characters": 14,
    "words": 3,
    "markdown": "<!-- page 1 -->\n\nDummy PDF file",
    "text": "Dummy PDF file",
    "fetchedAt": "2026-12-04T17:08:16Z"
  },
  {
    "url": "https://bitcoin.org/bitcoin.pdf",
    "finalUrl": "https://bitcoin.org/bitcoin.pdf",
    "status": "ok",
    "error": null,
    "fileName": "bitcoin.pdf",
    "title": null,
    "author": null,
    "subject": null,
    "keywords": null,
    "creator": "Writer",
    "producer": "OpenOffice.org 2.4",
    "createdAt": "2009-03-24T11:33:15-06:00",
    "modifiedAt": null,
    "pageCount": 9,
    "pagesExtracted": 9,
    "truncated": false,
    "encrypted": false,
    "scannedPages": 0,
    "ocrPages": 0,
    "sizeBytes": 184292,
    "sha256": "b1674191a88ec5cdd733e4240a81803105dc412d6c6708d53ab94fc248f4f553",
    "page": null,
    "pageStart": 1,
    "pageEnd": 9,
    "chunkIndex": null,
    "chunkCount": null,
    "heading": null,
    "characters": 21214,
    "words": 3546,
    "markdown": "<!-- page 1 -->\n\n# Bitcoin: A Peer-to-Peer Electronic Cash System\n\nSatoshi Nakamoto <email> www.bitcoin.org\n\nAbstract. A purely peer-to-peer version of elect...",
    "text": "Bitcoin: A Peer-to-Peer Electronic Cash System\nSatoshi Nakamoto\n<email>\nwww.bitcoin.org\nAbstract. A purely peer-to-peer version of electronic cash would allo...",
    "fetchedAt": "2026-12-04T17:08:16Z"
  },
  {
    "url": "https://www.rfc-editor.org/rfc/rfc9110.pdf",
    "finalUrl": "https://www.rfc-editor.org/rfc/rfc9110.pdf",
    "status": "ok",
    "error": null,
    "fileName": "rfc9110.pdf",
    "title": "RFC 9110: HTTP Semantics",
    "author": "Roy T. Fielding, Mark Nottingham, Julian Reschke",
    "subject": "The Hypertext Transfer Protocol (HTTP) is a stateless application-level protocol for distributed, collaborative, hypertext information systems. This document...",
    "keywords": null,
    "creator": "xml2rfc 3.12.10",
    "producer": "cairo 1.16.0 (https://cairographics.org)",
    "createdAt": "2022-06-06T11:15:02+07:00",
    "modifiedAt": "2022-06-06T11:15:19-07:00",
    "pageCount": 194,
    "pagesExtracted": 194,
    "truncated": false,
    "encrypted": false,
    "scannedPages": 0,
    "ocrPages": 0,
    "sizeBytes": 2858365,
    "sha256": "60b30efa1048900833d1758440247fe8ac85a3134f2327388dcb24e07d814c89",
    "page": null,
    "pageStart": 1,
    "pageEnd": 194,
    "chunkIndex": null,
    "chunkCount": null,
    "heading": null,
    "characters": 445204,
    "words": 68741,
    "markdown": "<!-- page 1 -->\n\n# RFC 9110 HTTP Semantics\n\n## Abstract\n\nThe Hypertext Transfer Protocol (HTTP) is a stateless application-level protocol for distributed, co...",
    "text": "RFC 9110\nHTTP Semantics\nAbstract\nThe Hypertext Transfer Protocol (HTTP) is a stateless application-level protocol for distributed,\ncollaborative, hypertext i...",
    "fetchedAt": "2026-12-04T17:08:16Z"
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **PDF extracted**: $4 per 1,000 ($0.004 each). One PDF file returned as Markdown and text, whatever its number of pages. Files that could not be read, addresses skipped and scanned files reported as needs_ocr are free.
- **Page read by OCR**: $5 per 1,000 ($0.005 each). One scanned page whose text was read by OCR, only when ocr is set to auto. Pages that already hold their text, and scanned pages on which OCR found nothing, are not charged.
- **Page or chunk row**: $0.02 per 1,000 ($0.00002 each). One row after the first of a document, only when you ask for one row per page or per chunk: $0.02 per 1,000 rows. With one row per document nothing is charged per row.

## Related

- [Website to Markdown Crawler](../website-to-markdown/): A whole website or docs section as clean Markdown for RAG and chatbots.
- [URL to Markdown](../url-to-markdown/): Clean Markdown for every URL in your list, for AI agents and RAG.
- [All tools in this repository](../README.md#markdown)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
