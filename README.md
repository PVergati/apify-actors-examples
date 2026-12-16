# Apify Actors examples: URL status, website to Markdown, job listings, EU tenders, PDF to Markdown and more

Ready-to-run examples for 19 data tools (Actors) published on the Apify Store by [pierpaolo_v80](https://apify.com/pierpaolo_v80). Each folder holds a small `input.json` and the same call in Python, JavaScript, curl and n8n, with a sample of real output and the price.

Every tool runs on the Apify platform: you send a JSON input, you get rows of JSON back (CSV and Excel too). You pay per result, with no start fee.

## Quick start

```bash
git clone https://github.com/PVergati/apify-actors-examples.git
cd apify-actors-examples/bulk-url-status-checker
pip install "apify-client>=3"
export APIFY_TOKEN=<your Apify API token>
python run.py
```

## Tools

<a id="site-checks"></a>
### Site checks & SEO

| Tool | What you get | Price | Links |
|---|---|---|---|
| **Bulk URL Status & Redirect Checker** | Status code, redirect chain and final URL for every link in your list. | $0.50 per 1,000 URLs | [examples](./bulk-url-status-checker/) · [Store](https://apify.com/pierpaolo_v80/bulk-url-status-checker) |
| **Broken Link Checker** | Crawls your site and lists every broken link with the pages to fix. | $0.50 per 1,000 links | [examples](./broken-link-checker-site-crawl/) · [Store](https://apify.com/pierpaolo_v80/broken-link-checker-site-crawl) |
| **On-Page SEO Audit** | A score from 0 to 100 and a list of fixes for every page. | $5 per 1,000 pages | [examples](./on-page-seo-audit/) · [Store](https://apify.com/pierpaolo_v80/on-page-seo-audit) |
| **Sitemap URL Extractor** | Every page listed in a website's sitemaps, with last-modified dates. | $0.30 per 1,000 URLs | [examples](./sitemap-url-extractor/) · [Store](https://apify.com/pierpaolo_v80/sitemap-url-extractor) |

<a id="markdown"></a>
### Web to Markdown for AI and RAG

| Tool | What you get | Price | Links |
|---|---|---|---|
| **Website to Markdown Crawler** | A whole website or docs section as clean Markdown for RAG and chatbots. | $1.80 per 1,000 pages until 31 Mar 2027 | [examples](./website-to-markdown/) · [Store](https://apify.com/pierpaolo_v80/website-to-markdown) |
| **URL to Markdown** | Clean Markdown for every URL in your list, for AI agents and RAG. | $0.80 per 1,000 pages until 31 Mar 2027 | [examples](./url-to-markdown/) · [Store](https://apify.com/pierpaolo_v80/url-to-markdown) |
| **PDF to Markdown** | PDF links in, clean Markdown and text out, with OCR for scans. | $4 per 1,000 PDFs | [examples](./pdf-to-markdown/) · [Store](https://apify.com/pierpaolo_v80/pdf-to-markdown) |

<a id="jobs"></a>
### Job listings

| Tool | What you get | Price | Links |
|---|---|---|---|
| **Jobs API: Greenhouse, Lever, Ashby, SmartRecruiters, Personio** | One keyword search across 7,500+ company career pages on five hiring systems. | $1.80 per 1,000 jobs until 31 Mar 2027 | [examples](./greenhouse-lever-ashby-jobs/) · [Store](https://apify.com/pierpaolo_v80/greenhouse-lever-ashby-jobs) |
| **Greenhouse Jobs Scraper** | Every open job of the companies you name on Greenhouse, only the new ones on a schedule. | $2 per 1,000 jobs | [examples](./greenhouse-jobs-search/) · [Store](https://apify.com/pierpaolo_v80/greenhouse-jobs-search) |
| **Ashby Jobs Scraper** | Every open job of the companies you name on Ashby, with salary as numbers. | $2 per 1,000 jobs | [examples](./ashby-jobs-search/) · [Store](https://apify.com/pierpaolo_v80/ashby-jobs-search) |
| **SmartRecruiters Jobs Scraper** | Every open job of the companies you name on SmartRecruiters, new ones only on a schedule. | $2 per 1,000 jobs | [examples](./smartrecruiters-jobs-search/) · [Store](https://apify.com/pierpaolo_v80/smartrecruiters-jobs-search) |
| **Personio Jobs Scraper** | Open jobs of the companies you name on Personio, only the new ones on a schedule. | $1 per 1,000 jobs | [examples](./personio-jobs-search/) · [Store](https://apify.com/pierpaolo_v80/personio-jobs-search) |
| **Remote Jobs API** | Remote jobs straight from company career pages on Greenhouse, Lever and Ashby. | $2 per 1,000 jobs | [examples](./remote-jobs-direct/) · [Store](https://apify.com/pierpaolo_v80/remote-jobs-direct) |

<a id="tenders-papers"></a>
### EU tenders & research papers

| Tool | What you get | Price | Links |
|---|---|---|---|
| **EU Public Tenders (TED)** | EU tenders by CPV code, country and deadline, one clean row per notice. | $3 per 1,000 notices | [examples](./eu-tenders-ted-search/) · [Store](https://apify.com/pierpaolo_v80/eu-tenders-ted-search) |
| **Research Papers Search** | Papers from arXiv, PubMed, Crossref and OpenAlex, merged and de-duplicated. | $2 per 1,000 papers | [examples](./research-papers-search/) · [Store](https://apify.com/pierpaolo_v80/research-papers-search) |

<a id="files-data"></a>
### Files & data

| Tool | What you get | Price | Links |
|---|---|---|---|
| **RSS Feed Reader** | RSS, Atom and JSON feeds as one clean table, only the new items on a schedule. | $1 per 1,000 items | [examples](./rss-feed-reader-new-items/) · [Store](https://apify.com/pierpaolo_v80/rss-feed-reader-new-items) |
| **Bulk File Downloader** | A list of file URLs in, ZIP archives with clean file names out. | $2 per 1,000 files | [examples](./bulk-file-downloader-zip/) · [Store](https://apify.com/pierpaolo_v80/bulk-file-downloader-zip) |
| **HTTP Request Runner** | Bulk API calls with pagination and field extraction; failed calls are free. | $0.70 per 1,000 responses | [examples](./bulk-http-request-runner/) · [Store](https://apify.com/pierpaolo_v80/bulk-http-request-runner) |
| **Merge & Dedup Datasets** | Merge datasets and files, remove duplicates, keep only new rows. | $0.40 per 1,000 rows | [examples](./dataset-merge-dedupe/) · [Store](https://apify.com/pierpaolo_v80/dataset-merge-dedupe) |

## What is in each folder

| File | What it does |
|---|---|
| `README.md` | The problem the tool solves, the input, a sample of real output, the price |
| `input.json` | A small, realistic input you can edit |
| `run.py` | Python, official [`apify-client`](https://pypi.org/project/apify-client/) |
| `run.mjs` | JavaScript, official [`apify-client`](https://www.npmjs.com/package/apify-client) |
| `run.sh` | curl against the `run-sync-get-dataset-items` endpoint |
| `n8n-workflow.json` | Manual Trigger and HTTP Request nodes, importable in n8n |

All examples cap the cost of a run at $0.05. `run.sh` and the n8n workflow use the synchronous endpoint, which waits up to 300 seconds for the run to finish; for longer runs use `run.py` or `run.mjs`.

To install the clients once for every folder, run `pip install -r requirements.txt` and `npm install` in the root. The JavaScript client v3 needs Node.js 22.15 or later; on older Node.js run `npm install apify-client@2` instead, the code is the same.

## Get an Apify API token

1. Create a free account on [apify.com](https://apify.com).
2. In Apify Console open **Settings → API & Integrations** and copy your token from **Personal API tokens**.
3. Put it in the `APIFY_TOKEN` environment variable. The examples never write it in code or in URLs: curl and n8n send it in the `Authorization: Bearer` header.

The free plan includes a monthly platform credit; see [Apify pricing](https://apify.com/pricing) for the current amount.

## Use from an AI assistant (MCP)

Any MCP client can call these tools through the official Apify MCP server at `https://mcp.apify.com`. Pick the tools with the `tools` parameter, for example:

```
https://mcp.apify.com?tools=pierpaolo_v80/url-to-markdown,pierpaolo_v80/website-to-markdown
```

Ready configurations, one URL per family and the local alternative are in [mcp/README.md](mcp/README.md).

## Need a custom version?

A variant of one of these tools, a new source or a one-off data job: write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).

## License

The examples are released under the [MIT License](LICENSE). The tools themselves run on Apify and are billed as shown on their Store pages.
