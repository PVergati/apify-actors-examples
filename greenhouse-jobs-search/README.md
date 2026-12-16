# Greenhouse Jobs Scraper: Company Search, Salary, New Jobs

Many companies publish their open jobs on Greenhouse, each on its own board. Type company names and get their open jobs as clean data, with the salary as numbers when it is published. On a schedule you get, and pay for, only the jobs that are new since the last run.

**Store page:** [https://apify.com/pierpaolo_v80/greenhouse-jobs-search](https://apify.com/pierpaolo_v80/greenhouse-jobs-search) · **Price:** $2 per 1,000 jobs, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "companies": [
    "Airbnb",
    "Coinbase"
  ],
  "maxItemsPerCompany": 5
}
```

| Field | What it does |
|---|---|
| `companies` | Company names, board tokens or addresses of Greenhouse job boards, one per line. Empty = search the built-in directory. |
| `maxItemsPerCompany` | Stop after N matching jobs for each company. 0 = no limit. |
| `titleKeywords` | Keep jobs whose title contains at least one of these words or phrases. Capitals do not matter. |
| `locations` | Keep jobs with at least one of these texts in their location or in the name or address of one of their offices. |
| `onlyNewJobs` | Return and charge only the jobs that no earlier run with the same `watchName` returned. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/greenhouse-jobs-search).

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
{"companies": ["Airbnb", "Coinbase"], "maxItemsPerCompany": 20}
```

```json
[
  {
    "source": "greenhouse",
    "company": "Airbnb",
    "companyToken": "airbnb",
    "id": "8365363",
    "requisitionId": "ONE",
    "title": "Account Executive (Hotels)",
    "department": "Sales",
    "team": null,
    "location": "Barcelona, Spain",
    "locations": [
      "Barcelona, Spain"
    ],
    "country": null,
    "remote": null,
    "workplaceType": null,
    "employmentType": null,
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-11-10T09:49:33Z",
    "updatedAt": "2026-12-03T06:52:23Z",
    "url": "https://careers.airbnb.com/positions/8365363?gh_jid=8365363",
    "applyUrl": "https://careers.airbnb.com/positions/8365363?gh_jid=8365363",
    "description": "Airbnb was born in 2007 when two hosts welcomed three guests to their San Francisco home, and has since grown to over 5 million hosts who have welcomed over...",
    "isNew": false
  },
  {
    "source": "greenhouse",
    "company": "Airbnb",
    "companyToken": "airbnb",
    "id": "8345532",
    "requisitionId": "ONE",
    "title": "AirCover Specialist, Claims Experience",
    "department": "Community Support",
    "team": null,
    "location": "Japan",
    "locations": [
      "Japan"
    ],
    "country": null,
    "remote": null,
    "workplaceType": null,
    "employmentType": null,
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-11-02T08:52:24Z",
    "updatedAt": "2026-12-03T06:52:23Z",
    "url": "https://careers.airbnb.com/positions/8345532?gh_jid=8345532",
    "applyUrl": "https://careers.airbnb.com/positions/8345532?gh_jid=8345532",
    "description": "Airbnb was born in 2007 when two hosts welcomed three guests to their San Francisco home, and has since grown to over 5 million hosts who have welcomed over...",
    "isNew": false
  },
  {
    "source": "greenhouse",
    "company": "Airbnb",
    "companyToken": "airbnb",
    "id": "7789554",
    "requisitionId": "ONE",
    "title": "Associate Legal Counsel, Japan",
    "department": "Legal",
    "team": null,
    "location": "Tokyo, Japan",
    "locations": [
      "Tokyo, Japan"
    ],
    "country": null,
    "remote": null,
    "workplaceType": null,
    "employmentType": null,
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-04-13T08:49:05Z",
    "updatedAt": "2026-12-03T06:52:23Z",
    "url": "https://careers.airbnb.com/positions/7789554?gh_jid=7789554",
    "applyUrl": "https://careers.airbnb.com/positions/7789554?gh_jid=7789554",
    "description": "Airbnb was born in 2007 when two hosts welcomed three guests to their San Francisco home, and has since grown to over 5 million hosts who have welcomed over...",
    "isNew": false
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Job**: $2 per 1,000 ($0.002 each). One job posting returned.

## Related

- [Jobs API: Greenhouse, Lever, Ashby, SmartRecruiters, Personio](../greenhouse-lever-ashby-jobs/): One keyword search across 7,500+ company career pages on five hiring systems.
- [Ashby Jobs Scraper](../ashby-jobs-search/): Every open job of the companies you name on Ashby, with salary as numbers.
- [SmartRecruiters Jobs Scraper](../smartrecruiters-jobs-search/): Every open job of the companies you name on SmartRecruiters, new ones only on a schedule.
- [Personio Jobs Scraper](../personio-jobs-search/): Open jobs of the companies you name on Personio, only the new ones on a schedule.
- [Remote Jobs API](../remote-jobs-direct/): Remote jobs straight from company career pages on Greenhouse, Lever and Ashby.
- [All tools in this repository](../README.md#jobs)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
