# EU Public Tenders (TED): Search by CPV, Country, Deadline

Finding the EU public tenders that match your trade means filtering TED (Tenders Electronic Daily) by CPV code, country and deadline, then copying the results out. This tool does the search and returns each notice as one clean row: title in your language, buyer, value as a number, deadline with the days left, links to the notice and its documents.

**Store page:** [https://apify.com/pierpaolo_v80/eu-tenders-ted-search](https://apify.com/pierpaolo_v80/eu-tenders-ted-search) · **Price:** $3 per 1,000 notices, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "cpvCodes": [
    "45000000"
  ],
  "countries": [
    "IT"
  ],
  "publishedWithinDays": 14,
  "maxItems": 10
}
```

| Field | What it does |
|---|---|
| `cpvCodes` | What is bought: `45000000`, `45000000-7`, or short forms (`45` means 45000000). A code covers everything below it in the CPV tree. |
| `countries` | Place of performance: `IT`, `ITA` or `Italy`. |
| `publishedWithinDays` | Published in the last N days, 1 to 365. Ignored when `publishedFrom` is set. |
| `maxItems` | Stop after this many notices. 0 means no limit. |
| `keywords` | Words or phrases in the full text of the notice, in the language they are written in. |
| `minDaysToDeadline` | Deadline at least N whole days away; 0 keeps everything still open. Notices without a deadline are dropped. |
| `onlyNew` | Return, and charge, only notices no earlier run with the same `watchName` returned. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/eu-tenders-ted-search).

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
{"cpvCodes": ["45000000"], "countries": ["IT"], "publishedWithinDays": 14, "maxItems": 20}
```

```json
[
  {
    "publicationNumber": "846431-2026",
    "noticeUrl": "https://ted.europa.eu/en/notice/-/detail/846431-2026",
    "pdfUrl": "https://ted.europa.eu/en/notice/846431-2026/pdf",
    "xmlUrl": "https://ted.europa.eu/en/notice/846431-2026/xml",
    "noticeKind": "competition",
    "noticeType": "cn-standard",
    "procedureType": "open",
    "title": "Italy – Construction work for water and sewage pipelines – Lavori di realizzazione condotta adduttrice S. Martino di colle Umberto - S. vendemiano 1° str. -...",
    "originalTitle": "Lavori di realizzazione condotta adduttrice S. Martino di colle Umberto - S. vendemiano 1° str. - tratto S.Martino - S. Fior (ADD04)",
    "description": "Lavori di realizzazione condotta adduttrice S. Martino di colle Umberto - S. vendemiano 1° str. - tratto S.Martino - S. Fior (ADD04)",
    "language": "ENG",
    "buyerName": "PIAVE SERVIZI S.P.A",
    "buyerCity": "Codognè",
    "buyerCountry": "IT",
    "buyerType": null,
    "buyerActivity": "water",
    "countries": [
      "IT"
    ],
    "regions": [
      "ITH34"
    ],
    "cpvCodes": [
      "45231300"
    ],
    "mainCpv": "45231300",
    "contractNature": [
      "works"
    ],
    "estimatedValue": 5656096.52,
    "awardedValue": null,
    "currency": "EUR",
    "lotsCount": 1,
    "isFramework": false,
    "deadlineAt": "2027-02-09T12:00:00+01:00",
    "daysToDeadline": 66,
    "documentsUrl": "https://viveracquaprocurement.bravosolution.com/web/login.html",
    "submissionUrl": "https://viveracquaprocurement.bravosolution.com/web/login.html",
    "winnerCountries": [],
    "winnerSizes": [],
    "publishedAt": "2026-12-04",
    "dispatchedAt": "2026-12-03",
    "procedureId": "839d7952-6adb-4af7-b3cb-8a1f02242b98",
    "isNew": false
  },
  {
    "publicationNumber": "845603-2026",
    "noticeUrl": "https://ted.europa.eu/en/notice/-/detail/845603-2026",
    "pdfUrl": "https://ted.europa.eu/en/notice/845603-2026/pdf",
    "xmlUrl": "https://ted.europa.eu/en/notice/845603-2026/xml",
    "noticeKind": "competition",
    "noticeType": "cn-standard",
    "procedureType": "open",
    "title": "Italy – Road-maintenance works – LAVORI DI MANUTENZIONE DELLE PAVIMENTAZIONI.",
    "originalTitle": "LAVORI DI MANUTENZIONE DELLE PAVIMENTAZIONI.",
    "description": "I lavori consistono nella manutenzione ordinaria delle pavimentazioni in conglomerato bituminoso del tracciato autostradale e lungo le relative pertinenze vi...",
    "language": "ENG",
    "buyerName": "Autostrada dei Fiori SpA",
    "buyerCity": "Imperia",
    "buyerCountry": "IT",
    "buyerType": "pub-undert",
    "buyerActivity": "hc-am",
    "countries": [
      "IT"
    ],
    "regions": [
      "ITC11",
      "ITC16",
      "ITC32"
    ],
    "cpvCodes": [
      "45233141"
    ],
    "mainCpv": "45233141",
    "contractNature": [
      "works"
    ],
    "estimatedValue": 15000000,
    "awardedValue": null,
    "currency": "EUR",
    "lotsCount": 2,
    "isFramework": true,
    "deadlineAt": "2027-01-21T12:00:00+01:00",
    "daysToDeadline": 47,
    "documentsUrl": "https://autostradadeifiori.acquistitelematici.it/tender/529",
    "submissionUrl": "https://autostradadeifiori.acquistitelematici.it/tender/529",
    "winnerCountries": [],
    "winnerSizes": [],
    "publishedAt": "2026-12-04",
    "dispatchedAt": "2026-12-02",
    "procedureId": "75dc649e-10c9-494a-ae10-f40c2a87cd32",
    "isNew": false
  },
  {
    "publicationNumber": "843972-2026",
    "noticeUrl": "https://ted.europa.eu/en/notice/-/detail/843972-2026",
    "pdfUrl": "https://ted.europa.eu/en/notice/843972-2026/pdf",
    "xmlUrl": "https://ted.europa.eu/en/notice/843972-2026/xml",
    "noticeKind": "competition",
    "noticeType": "cn-standard",
    "procedureType": "open",
    "title": "Italy – Road-maintenance works – ACCORDO QUADRO PER I LAVORI DI MANUTENZIONE ORDINARIA E STRAORDINARIA E SERVIZI STRADALI LUNGO LE SSPP – PERIODO 2027-2029",
    "originalTitle": "ACCORDO QUADRO PER I LAVORI DI MANUTENZIONE ORDINARIA E STRAORDINARIA E SERVIZI STRADALI LUNGO LE SSPP – PERIODO 2027-2029",
    "description": "ACCORDO QUADRO PER I LAVORI DI MANUTENZIONE ORDINARIA E STRAORDINARIA E SERVIZI STRADALI LUNGO LE SSPP – PERIODO 2027-2029",
    "language": "ENG",
    "buyerName": "Provincia di Varese",
    "buyerCity": "Varese",
    "buyerCountry": "IT",
    "buyerType": "la",
    "buyerActivity": "gen-pub",
    "countries": [
      "IT"
    ],
    "regions": [
      "ITC41"
    ],
    "cpvCodes": [
      "45233141"
    ],
    "mainCpv": "45233141",
    "contractNature": [
      "works"
    ],
    "estimatedValue": 19200000,
    "awardedValue": null,
    "currency": "EUR",
    "lotsCount": 3,
    "isFramework": true,
    "deadlineAt": "2027-01-07T12:00:00+01:00",
    "daysToDeadline": 33,
    "documentsUrl": "https://provincia-va.acquistitelematici.it/list/tender/procedure-gara",
    "submissionUrl": "https://provincia-va.acquistitelematici.it/list/tender/procedure-gara",
    "winnerCountries": [],
    "winnerSizes": [],
    "publishedAt": "2026-12-04",
    "dispatchedAt": "2026-12-02",
    "procedureId": "d8090b4c-21fc-4fd2-88e6-d79d8fc11f00",
    "isNew": false
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Notice**: $3 per 1,000 ($0.003 each). One procurement notice returned.

## Related

- [Research Papers Search](../research-papers-search/): Papers from arXiv, PubMed, Crossref and OpenAlex, merged and de-duplicated.
- [All tools in this repository](../README.md#tenders-papers)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
