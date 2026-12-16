# Jobs API: Greenhouse, Lever, Ashby, SmartRecruiters & More

Job data is spread over thousands of company career pages on different hiring systems. This tool searches more than 7,500 company career pages on Greenhouse, Lever, Ashby, SmartRecruiters and Personio in one go and returns every job in the same clean format. Search by role, location, remote and date, or read the boards of the companies you choose.

**Store page:** [https://apify.com/pierpaolo_v80/greenhouse-lever-ashby-jobs](https://apify.com/pierpaolo_v80/greenhouse-lever-ashby-jobs) · **Price:** $1.80 per 1,000 jobs until 31 Mar 2027, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "keywords": [
    "data engineer"
  ],
  "postedWithinDays": 30,
  "maxItems": 10
}
```

| Field | What it does |
|---|---|
| `keywords` | Keep jobs whose title contains at least one of these words or phrases (case-insensitive). |
| `postedWithinDays` | Keep only jobs published in the last N days. |
| `maxItems` | Stop after N jobs in total. |
| `location` | Keep jobs whose location contains this text (`London`, `Germany`, ...). |
| `remoteOnly` | Keep only jobs marked as remote. |
| `boards` | Optional. Career page URLs or shorthand. Empty = search the directory. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/greenhouse-lever-ashby-jobs).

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
{"boards": ["greenhouse:stripe", "lever:palantir", "ashby:Ashby", "smartrecruiters:Canva", "smartrecruiters:BoschGroup", "personio:1komma5grad", "personio:ottonova", "greenhouse:airbnb"], "maxItemsPerBoard": 1}
```

```json
[
  {
    "ats": "greenhouse",
    "board": "stripe",
    "company": "Stripe",
    "id": "8138044",
    "title": "Account Executive, AI Sales",
    "department": "1654 Account Executives (AI)",
    "team": null,
    "location": "San Francisco, CA",
    "workplaceType": null,
    "remote": null,
    "employmentType": null,
    "compensation": null,
    "publishedAt": "2026-09-18T17:27:51Z",
    "updatedAt": "2026-11-19T17:12:23Z",
    "url": "https://stripe.com/jobs/search?gh_jid=8138044",
    "applyUrl": "https://stripe.com/jobs/search?gh_jid=8138044",
    "description": "About Stripe\nStripe is a financial infrastructure platform for businesses. Millions of companies - from the world’s largest enterprises to the most ambitious..."
  },
  {
    "ats": "lever",
    "board": "palantir",
    "company": "palantir",
    "id": "6ed76ce8-4156-4b60-b120-403538bd66cd",
    "title": "Administrative Business Partner",
    "department": null,
    "team": "Administrative",
    "location": "Singapore, Singapore",
    "workplaceType": "hybrid",
    "remote": false,
    "employmentType": "Full-time",
    "compensation": null,
    "publishedAt": "2026-08-11T17:38:11Z",
    "updatedAt": null,
    "url": "https://jobs.lever.co/palantir/6ed76ce8-4156-4b60-b120-403538bd66cd",
    "applyUrl": "https://jobs.lever.co/palantir/6ed76ce8-4156-4b60-b120-403538bd66cd/apply",
    "description": "A World-Changing Company\nPalantir builds the world’s leading software for data-driven decisions and operations. By bringing the right data to the people who..."
  },
  {
    "ats": "ashby",
    "board": "Ashby",
    "company": "Ashby",
    "id": "7458d4e9-da2e-47bd-98cb-adfda43d42b2",
    "title": "Engineering Manager - EU",
    "department": "Engineering",
    "team": "EMEA Engineering",
    "location": "Remote - European Union",
    "workplaceType": "remote",
    "remote": true,
    "employmentType": "FullTime",
    "compensation": "€150K – €250K • Offers Equity • Offers Bonus",
    "publishedAt": "2024-03-04T14:29:08Z",
    "updatedAt": null,
    "url": "https://jobs.ashbyhq.com/Ashby/7458d4e9-da2e-47bd-98cb-adfda43d42b2",
    "applyUrl": "https://jobs.ashbyhq.com/Ashby/7458d4e9-da2e-47bd-98cb-adfda43d42b2/application",
    "description": "Hi 👋 I’m Colin https://uk.linkedin.com/in/colinhoweuk, Director of Engineering, Europe. How do you feel about software engineers writing product specs, makin..."
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Job**: $1.80 per 1,000 ($0.0018 each) until 31 March 2027, launch price; $2 per 1,000 from 1 April 2027. One job posting returned.

## Related

- [Greenhouse Jobs Scraper](../greenhouse-jobs-search/): Every open job of the companies you name on Greenhouse, only the new ones on a schedule.
- [Ashby Jobs Scraper](../ashby-jobs-search/): Every open job of the companies you name on Ashby, with salary as numbers.
- [SmartRecruiters Jobs Scraper](../smartrecruiters-jobs-search/): Every open job of the companies you name on SmartRecruiters, new ones only on a schedule.
- [Personio Jobs Scraper](../personio-jobs-search/): Open jobs of the companies you name on Personio, only the new ones on a schedule.
- [Remote Jobs API](../remote-jobs-direct/): Remote jobs straight from company career pages on Greenhouse, Lever and Ashby.
- [All tools in this repository](../README.md#jobs)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
