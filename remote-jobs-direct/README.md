# Remote Jobs API: Greenhouse, Lever & Ashby Career Pages

Remote jobs read from the place where companies publish them first: the career pages of nearly 3,000 companies on Greenhouse, Lever and Ashby. Every job is open at the moment of the run, says where it may be done from, and carries the salary as numbers when the company publishes it.

**Store page:** [https://apify.com/pierpaolo_v80/remote-jobs-direct](https://apify.com/pierpaolo_v80/remote-jobs-direct) · **Price:** $2 per 1,000 jobs, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "titleKeywords": [
    "engineer"
  ],
  "maxItems": 10,
  "maxItemsPerCompany": 2
}
```

| Field | What it does |
|---|---|
| `titleKeywords` | Keep jobs whose title contains at least one of these words or phrases. Capitals do not matter. |
| `maxItems` | Stop the run after N jobs. 0 = no limit. |
| `maxItemsPerCompany` | Take at most N matching jobs from each company. 0 = no limit. |
| `regions` | Keep jobs whose `remoteScope`, `locations` or `country` name at least one of these places, as whole words (`India` does not match `Indiana`). `US`, `UK`, `EU` and `Worldwide` also find their other names. |
| `postedWithinDays` | Keep only jobs first published in the last N days. |
| `onlyNewJobs` | Return and charge only the jobs that no earlier run with the same `watchName` returned (default `false`). |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/remote-jobs-direct).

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
{"titleKeywords": ["engineer"], "maxItems": 30, "maxItemsPerCompany": 5}
```

```json
[
  {
    "source": "greenhouse",
    "company": "Speechify",
    "companyToken": "speechify",
    "id": "6229014004",
    "requisitionId": "133",
    "title": "Software Engineer, AI Data",
    "department": null,
    "team": null,
    "location": "Remote",
    "locations": [
      "Remote"
    ],
    "country": null,
    "remote": true,
    "remoteScope": "Remote",
    "workplaceType": null,
    "employmentType": null,
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-10-20T02:57:48Z",
    "updatedAt": "2026-10-20T02:57:50Z",
    "url": "https://job-boards.greenhouse.io/speechify/jobs/6229014004",
    "applyUrl": "https://job-boards.greenhouse.io/speechify/jobs/6229014004",
    "isNew": false,
    "openings": 2
  },
  {
    "source": "greenhouse",
    "company": "Speechify",
    "companyToken": "speechify",
    "id": "6229238004",
    "requisitionId": "133",
    "title": "Software Engineer, AI Data - Aarhus, Denmark",
    "department": null,
    "team": null,
    "location": "Remote",
    "locations": [
      "Remote"
    ],
    "country": null,
    "remote": true,
    "remoteScope": "Remote",
    "workplaceType": null,
    "employmentType": null,
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-10-20T03:06:07Z",
    "updatedAt": "2026-10-20T03:06:09Z",
    "url": "https://job-boards.greenhouse.io/speechify/jobs/6229238004",
    "applyUrl": "https://job-boards.greenhouse.io/speechify/jobs/6229238004",
    "isNew": false,
    "openings": 1
  },
  {
    "source": "greenhouse",
    "company": "Speechify",
    "companyToken": "speechify",
    "id": "6229256004",
    "requisitionId": "133",
    "title": "Software Engineer, AI Data - Ahmedabad, India",
    "department": null,
    "team": null,
    "location": "Remote",
    "locations": [
      "Remote"
    ],
    "country": null,
    "remote": true,
    "remoteScope": "Remote",
    "workplaceType": null,
    "employmentType": null,
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-10-20T03:04:05Z",
    "updatedAt": "2026-10-20T03:04:06Z",
    "url": "https://job-boards.greenhouse.io/speechify/jobs/6229256004",
    "applyUrl": "https://job-boards.greenhouse.io/speechify/jobs/6229256004",
    "isNew": false,
    "openings": 1
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Remote job**: $2 per 1,000 ($0.002 each). One remote job returned.

## Related

- [Jobs API: Greenhouse, Lever, Ashby, SmartRecruiters, Personio](../greenhouse-lever-ashby-jobs/): One keyword search across 7,500+ company career pages on five hiring systems.
- [Greenhouse Jobs Scraper](../greenhouse-jobs-search/): Every open job of the companies you name on Greenhouse, only the new ones on a schedule.
- [Ashby Jobs Scraper](../ashby-jobs-search/): Every open job of the companies you name on Ashby, with salary as numbers.
- [SmartRecruiters Jobs Scraper](../smartrecruiters-jobs-search/): Every open job of the companies you name on SmartRecruiters, new ones only on a schedule.
- [Personio Jobs Scraper](../personio-jobs-search/): Open jobs of the companies you name on Personio, only the new ones on a schedule.
- [All tools in this repository](../README.md#jobs)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
