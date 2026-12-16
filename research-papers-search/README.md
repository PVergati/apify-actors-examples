# Research Papers Search: arXiv, PubMed, Crossref, OpenAlex

A literature search across arXiv, PubMed, Crossref and OpenAlex returns the same paper several times, in different formats. Write a topic, or paste DOIs, arXiv ids and PubMed ids, and get one row per paper: merged across sources, without duplicates, ranked, with abstract, citation count, open-access PDF link and a BibTeX entry.

**Store page:** [https://apify.com/pierpaolo_v80/research-papers-search](https://apify.com/pierpaolo_v80/research-papers-search) · **Price:** $2 per 1,000 papers, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "queries": [
    "retrieval augmented generation"
  ],
  "maxResultsPerQuery": 5,
  "sortBy": "citations",
  "yearFrom": 2020
}
```

| Field | What it does |
|---|---|
| `queries` | Search queries, one per line: plain words, or a phrase in double quotes. Each query returns its own ranked list. |
| `maxResultsPerQuery` | Papers returned per query after the merge, 1 to 200. Each source is asked for this many. |
| `sortBy` | `relevance`, `citations` or `newest`. |
| `yearFrom` | Keep the papers published within these years. |
| `ids` | Identifiers, up to 1,000: DOI (`10.1038/nature14539`, `doi:...`, `https://doi.org/...`), arXiv id (`1706.03762`, `arXiv:1706.03762v7`, `hep-th/9901001`, an arxiv.org address), PubMed id (`pmid:26017442` or a pubmed.ncbi.nlm.nih.gov address), PubMed Central id (`PMC7778908`). |
| `openAccessOnly` | Keep only the papers known to be open access. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/research-papers-search).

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
{"queries": ["retrieval augmented generation"], "maxResultsPerQuery": 10, "sortBy": "citations", "yearFrom": 2020}
```

```json
[
  {
    "status": "ok",
    "query": "retrieval augmented generation",
    "inputId": null,
    "rank": 1,
    "relevanceScore": 0.01639,
    "title": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    "authors": [
      "Patrick Lewis",
      "Ethan Perez",
      "Aleksandra Piktus"
    ],
    "authorsTruncated": false,
    "firstAuthor": "Patrick Lewis",
    "year": 2020,
    "publicationDate": "2020-05-22",
    "venue": "neural information processing systems",
    "publisher": "Neural Information Processing Systems Foundation",
    "type": "proceedings-article",
    "doi": "10.48550/arxiv.2005.11401",
    "doiUrl": "https://doi.org/10.48550/arxiv.2005.11401",
    "arxivId": "2005.11401",
    "pmid": null,
    "pmcid": null,
    "openAlexId": "W3098425262",
    "abstract": "Large pre-trained language models have been shown to store factual knowledge in their parameters, and achieve state-of-the-art results when fine-tuned on dow...",
    "citedByCount": 21688,
    "citationCounts": {
      "openalex": 21688
    },
    "isOpenAccess": true,
    "pdfUrl": "https://arxiv.org/pdf/2005.11401",
    "url": "https://doi.org/10.48550/arxiv.2005.11401",
    "subjects": [
      "cs.CL",
      "cs.LG",
      "Topic Modeling"
    ],
    "sources": [
      "arxiv",
      "openalex"
    ],
    "bibtex": "@inproceedings{lewis2020retrieval,\n  title = {Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks},\n  author = {Lewis, Patrick and Perez, Ethan...",
    "error": null
  },
  {
    "status": "ok",
    "query": "retrieval augmented generation",
    "inputId": null,
    "rank": 2,
    "relevanceScore": 0.01587,
    "title": "Retrieval-Augmented Generation for Large Language Models: A Survey",
    "authors": [
      "Yunfan Gao",
      "Yun Xiong",
      "Xinyu Gao"
    ],
    "authorsTruncated": false,
    "firstAuthor": "Yunfan Gao",
    "year": 2023,
    "publicationDate": "2023-12-18",
    "venue": "arXiv",
    "publisher": "arXiv",
    "type": "preprint",
    "doi": "10.48550/arxiv.2312.10997",
    "doiUrl": "https://doi.org/10.48550/arxiv.2312.10997",
    "arxivId": "2312.10997",
    "pmid": null,
    "pmcid": null,
    "openAlexId": "W4389984066",
    "abstract": "Large Language Models (LLMs) showcase impressive capabilities but encounter challenges like hallucination, outdated knowledge, and non-transparent, untraceab...",
    "citedByCount": 9279,
    "citationCounts": {
      "openalex": 9279
    },
    "isOpenAccess": true,
    "pdfUrl": "https://arxiv.org/pdf/2312.10997",
    "url": "https://doi.org/10.48550/arxiv.2312.10997",
    "subjects": [
      "cs.CL",
      "cs.AI",
      "Topic Modeling"
    ],
    "sources": [
      "arxiv",
      "openalex"
    ],
    "bibtex": "@misc{gao2023retrieval,\n  title = {Retrieval-Augmented Generation for Large Language Models: A Survey},\n  author = {Gao, Yunfan and Xiong, Yun and Gao, Xinyu...",
    "error": null
  },
  {
    "status": "ok",
    "query": "retrieval augmented generation",
    "inputId": null,
    "rank": 3,
    "relevanceScore": 0.01562,
    "title": "From Local to Global: A Graph RAG Approach to Query-Focused Summarization",
    "authors": [
      "Darren Edge",
      "Ha Trinh",
      "Newman Cheng"
    ],
    "authorsTruncated": false,
    "firstAuthor": "Darren Edge",
    "year": 2024,
    "publicationDate": "2024-04-24",
    "venue": "arXiv",
    "publisher": "arXiv",
    "type": "preprint",
    "doi": "10.48550/arxiv.2404.16130",
    "doiUrl": "https://doi.org/10.48550/arxiv.2404.16130",
    "arxivId": "2404.16130",
    "pmid": null,
    "pmcid": null,
    "openAlexId": "W4395686609",
    "abstract": "The use of retrieval-augmented generation (RAG) to retrieve relevant information from an external knowledge source enables large language models (LLMs) to an...",
    "citedByCount": 3900,
    "citationCounts": {
      "openalex": 3900
    },
    "isOpenAccess": true,
    "pdfUrl": "https://arxiv.org/pdf/2404.16130",
    "url": "https://doi.org/10.48550/arxiv.2404.16130",
    "subjects": [
      "cs.CL",
      "cs.AI",
      "cs.IR"
    ],
    "sources": [
      "arxiv",
      "openalex"
    ],
    "bibtex": "@misc{edge2024local,\n  title = {From Local to Global: A Graph RAG Approach to Query-Focused Summarization},\n  author = {Edge, Darren and Trinh, Ha and Cheng,...",
    "error": null
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Paper**: $2 per 1,000 ($0.002 each). One paper returned: merged from the sources that know it, with abstract, citation count, open-access PDF link and BibTeX when available. Queries without results, identifiers not found and errors are free.

## Related

- [EU Public Tenders (TED)](../eu-tenders-ted-search/): EU tenders by CPV code, country and deadline, one clean row per notice.
- [All tools in this repository](../README.md#tenders-papers)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
