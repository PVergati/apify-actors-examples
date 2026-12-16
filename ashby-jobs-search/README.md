# Ashby Jobs Scraper: Company Search, Salary, New Jobs

Many companies publish their open jobs on Ashby, each on its own board. Type company names and get their open jobs as clean data, with the salary as numbers. On a schedule you get, and pay for, only the jobs that are new since the last run.

**Store page:** [https://apify.com/pierpaolo_v80/ashby-jobs-search](https://apify.com/pierpaolo_v80/ashby-jobs-search) · **Price:** $2 per 1,000 jobs, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "companies": [
    "OpenAI",
    "Ramp"
  ],
  "maxItemsPerCompany": 5
}
```

| Field | What it does |
|---|---|
| `companies` | Company names, board names or addresses of Ashby job boards, one per line. Empty = search the built-in directory. |
| `maxItemsPerCompany` | Stop after N matching jobs for each company. 0 = no limit. |
| `titleKeywords` | Keep jobs whose title contains at least one of these words or phrases. Capitals do not matter. |
| `locations` | Keep jobs with at least one of these texts in their location, in a secondary location or in their country. |
| `onlyNewJobs` | Return and charge only the jobs that no earlier run with the same `watchName` returned. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/ashby-jobs-search).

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
{"companies": ["OpenAI", "Ramp"], "maxItemsPerCompany": 20}
```

```json
[
  {
    "source": "ashby",
    "company": "openai",
    "companyToken": "openai",
    "id": "8fb1615c-34bf-47c4-a1d1-b7b2f836bbd3",
    "requisitionId": null,
    "title": "Technical Program Manager, Compute Infrastructure",
    "department": "Technical Program Management",
    "team": "Technical Program Management",
    "location": "San Francisco",
    "locations": [
      "San Francisco"
    ],
    "country": "United States",
    "remote": false,
    "workplaceType": "hybrid",
    "employmentType": "FullTime",
    "salaryMin": 207000,
    "salaryMax": 285000,
    "salaryCurrency": "USD",
    "salaryPeriod": "year",
    "salaryText": "$207K – $285K • Offers Equity",
    "publishedAt": "2026-11-05T02:20:02Z",
    "updatedAt": null,
    "url": "https://jobs.ashbyhq.com/openai/8fb1615c-34bf-47c4-a1d1-b7b2f836bbd3",
    "applyUrl": "https://jobs.ashbyhq.com/openai/8fb1615c-34bf-47c4-a1d1-b7b2f836bbd3/application",
    "description": "ABOUT THE TEAM\nThe Compute Infrastructure team runs the GPU fleet and large-scale compute clusters that serve the models backing ChatGPT and the API, while a...",
    "isNew": false
  },
  {
    "source": "ashby",
    "company": "openai",
    "companyToken": "openai",
    "id": "240d459b-696d-43eb-8497-fab3e56ecd9b",
    "requisitionId": null,
    "title": "Research Engineer",
    "department": "Research",
    "team": "Research",
    "location": "San Francisco",
    "locations": [
      "San Francisco"
    ],
    "country": "United States",
    "remote": null,
    "workplaceType": null,
    "employmentType": "FullTime",
    "salaryMin": 250000,
    "salaryMax": 445000,
    "salaryCurrency": "USD",
    "salaryPeriod": "year",
    "salaryText": "$250K – $445K • Offers Equity",
    "publishedAt": "2025-04-05T00:03:20Z",
    "updatedAt": null,
    "url": "https://jobs.ashbyhq.com/openai/240d459b-696d-43eb-8497-fab3e56ecd9b",
    "applyUrl": "https://jobs.ashbyhq.com/openai/240d459b-696d-43eb-8497-fab3e56ecd9b/application",
    "description": "By applying to this role, you will be considered for Research Engineer roles across all teams at OpenAI.\nAbout the Role\nAs a Research Engineer here, you will...",
    "isNew": false
  },
  {
    "source": "ashby",
    "company": "openai",
    "companyToken": "openai",
    "id": "2560ed50-5535-42b8-b069-9ebc28ce7493",
    "requisitionId": null,
    "title": "Researcher, Safety Training",
    "department": "Research",
    "team": "Safety Systems",
    "location": "San Francisco",
    "locations": [
      "San Francisco"
    ],
    "country": "United States",
    "remote": null,
    "workplaceType": null,
    "employmentType": "FullTime",
    "salaryMin": 380000,
    "salaryMax": 500000,
    "salaryCurrency": "USD",
    "salaryPeriod": "year",
    "salaryText": "$380K – $500K • Offers Equity",
    "publishedAt": "2023-05-25T04:06:29Z",
    "updatedAt": null,
    "url": "https://jobs.ashbyhq.com/openai/2560ed50-5535-42b8-b069-9ebc28ce7493",
    "applyUrl": "https://jobs.ashbyhq.com/openai/2560ed50-5535-42b8-b069-9ebc28ce7493/application",
    "description": "ABOUT THE TEAM\nSafety Research at OpenAI is responsible for ensuring our most capable models can be safely deployed in the real world. The Safety Training te...",
    "isNew": false
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Job**: $2 per 1,000 ($0.002 each). One job posting returned.

## Related

- [Jobs API: Greenhouse, Lever, Ashby, SmartRecruiters, Personio](../greenhouse-lever-ashby-jobs/): One keyword search across 7,500+ company career pages on five hiring systems.
- [Greenhouse Jobs Scraper](../greenhouse-jobs-search/): Every open job of the companies you name on Greenhouse, only the new ones on a schedule.
- [SmartRecruiters Jobs Scraper](../smartrecruiters-jobs-search/): Every open job of the companies you name on SmartRecruiters, new ones only on a schedule.
- [Personio Jobs Scraper](../personio-jobs-search/): Open jobs of the companies you name on Personio, only the new ones on a schedule.
- [Remote Jobs API](../remote-jobs-direct/): Remote jobs straight from company career pages on Greenhouse, Lever and Ashby.
- [All tools in this repository](../README.md#jobs)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
