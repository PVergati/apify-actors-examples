# SmartRecruiters Jobs Scraper: Search by Company, New Jobs

Many companies publish their open jobs on SmartRecruiters, each on its own board. Type company names and get their open jobs as clean data: title, location, country, department, employment type, dates, description and salary range. On a schedule you get, and pay for, only the jobs that are new since the last run.

**Store page:** [https://apify.com/pierpaolo_v80/smartrecruiters-jobs-search](https://apify.com/pierpaolo_v80/smartrecruiters-jobs-search) · **Price:** $2 per 1,000 jobs, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "companies": [
    "Canva",
    "Swissquote"
  ],
  "maxItemsPerCompany": 5
}
```

| Field | What it does |
|---|---|
| `companies` | Company names, SmartRecruiters identifiers or addresses of job pages, one per line. Empty = search the built-in directory. |
| `maxItemsPerCompany` | Stop after N matching jobs for each company, newest first. 0 = no limit. |
| `titleKeywords` | Keep jobs whose title contains at least one of these words or phrases. Capitals do not matter. |
| `countries` | Keep jobs in these countries, as two-letter codes (`DE`, `US`, `GB`). Applied by the API itself. |
| `onlyNewJobs` | Return and charge only the jobs that no earlier run with the same `watchName` returned. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/smartrecruiters-jobs-search).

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
{"companies": ["Canva", "Swissquote"], "maxItemsPerCompany": 4}
```

```json
[
  {
    "source": "smartrecruiters",
    "company": "Canva",
    "companyToken": "Canva",
    "id": "6000000001630601",
    "requisitionId": "R103182",
    "title": "Account Executive - Gov't & Healthcare",
    "department": null,
    "function": "Sales",
    "industry": "Computer Software",
    "location": "London, POST-LON, United Kingdom",
    "city": "London",
    "region": "POST-LON",
    "country": "GB",
    "remote": false,
    "workplaceType": "hybrid",
    "employmentType": "Full-time",
    "experienceLevel": null,
    "language": "en",
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "publishedAt": "2026-12-04T16:22:23Z",
    "expiresAt": null,
    "url": "https://jobs.smartrecruiters.com/Canva/6000000001630601-account-executive-gov-t-healthcare",
    "applyUrl": "https://jobs.smartrecruiters.com/Canva/6000000001630601-account-executive-gov-t-healthcare?oga=true",
    "description": "Job Description\nJoin the team redefining how the world experiences design.\nHiya, g'day, mabuhay, kia ora, 你好, hallo, vítejte!\nThanks for stopping by. We know...",
    "isNew": false
  },
  {
    "source": "smartrecruiters",
    "company": "Canva",
    "companyToken": "Canva",
    "id": "6000000001628439",
    "requisitionId": "R103174",
    "title": "Mid-Market Account Executive, South East Asia",
    "department": null,
    "function": "Sales",
    "industry": "Computer Software",
    "location": "Singapore, Singapore",
    "city": "Singapore",
    "region": null,
    "country": "SG",
    "remote": true,
    "workplaceType": "remote",
    "employmentType": "Full-time",
    "experienceLevel": null,
    "language": "en",
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "publishedAt": "2026-12-03T23:21:25Z",
    "expiresAt": null,
    "url": "https://jobs.smartrecruiters.com/Canva/6000000001628439-mid-market-account-executive-south-east-asia",
    "applyUrl": "https://jobs.smartrecruiters.com/Canva/6000000001628439-mid-market-account-executive-south-east-asia?oga=true",
    "description": "Job Description\nJoin the team redefining how the world experiences design.\nHey, hello, hiya, g'day, mabuhay, kia ora, 你好, hallo, vítejte!\nThanks for stopping...",
    "isNew": false
  },
  {
    "source": "smartrecruiters",
    "company": "Canva",
    "companyToken": "Canva",
    "id": "6000000001628321",
    "requisitionId": "R103184",
    "title": "Strategic Account Executive, South East Asia",
    "department": null,
    "function": "Sales",
    "industry": "Computer Software",
    "location": "Singapore, Singapore",
    "city": "Singapore",
    "region": null,
    "country": "SG",
    "remote": false,
    "workplaceType": null,
    "employmentType": "Full-time",
    "experienceLevel": null,
    "language": "en",
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "publishedAt": "2026-12-03T22:46:15Z",
    "expiresAt": null,
    "url": "https://jobs.smartrecruiters.com/Canva/6000000001628321-strategic-account-executive-south-east-asia",
    "applyUrl": "https://jobs.smartrecruiters.com/Canva/6000000001628321-strategic-account-executive-south-east-asia?oga=true",
    "description": "Job Description\nJoin the team redefining how the world experiences design.\nHey, hello, hiya, g'day, mabuhay, kia ora, 你好, hallo, vítejte!\nThanks for stopping...",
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
- [Ashby Jobs Scraper](../ashby-jobs-search/): Every open job of the companies you name on Ashby, with salary as numbers.
- [Personio Jobs Scraper](../personio-jobs-search/): Open jobs of the companies you name on Personio, only the new ones on a schedule.
- [Remote Jobs API](../remote-jobs-direct/): Remote jobs straight from company career pages on Greenhouse, Lever and Ashby.
- [All tools in this repository](../README.md#jobs)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
