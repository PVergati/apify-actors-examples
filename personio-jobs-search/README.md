# Personio Jobs Scraper: Company Search, Only New Jobs

Many European companies publish their open jobs on Personio, each on its own page. Type company names and get their open jobs as clean data: title, office, schedule, seniority, employment type, the salary when the company publishes it and the full description. On a schedule you get, and pay for, only the jobs that are new since the last run.

**Store page:** [https://apify.com/pierpaolo_v80/personio-jobs-search](https://apify.com/pierpaolo_v80/personio-jobs-search) · **Price:** $1 per 1,000 jobs, no start fee

## The input you need

This folder's [`input.json`](input.json):

```json
{
  "companies": [
    "Jedox",
    "Softing"
  ],
  "maxItemsPerCompany": 5
}
```

| Field | What it does |
|---|---|
| `companies` | Company names, Personio names or addresses of Personio career pages or jobs, one per line. Empty = search the built-in directory. |
| `maxItemsPerCompany` | Stop after N matching jobs for each company, newest first. 0 = no limit. |
| `titleKeywords` | Keep jobs whose title contains at least one of these words or phrases. Capitals do not matter. Titles are in the language the company wrote them in. |
| `locations` | Keep jobs with at least one of these texts in their office or in one of their additional offices. |
| `onlyNewJobs` | Return and charge only the jobs that no earlier run with the same `watchName` returned. |

All the other options are described on the [Store page](https://apify.com/pierpaolo_v80/personio-jobs-search).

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
{"companies": ["Jedox", "Softing"], "maxItemsPerCompany": 4}
```

```json
[
  {
    "source": "personio",
    "company": "jedox",
    "companyToken": "jedox",
    "id": "2916510",
    "title": "(Senior) Account Executive (m/w/d)",
    "department": "Go-to-Market",
    "recruitingCategory": "General: All Stages",
    "subcompany": "Jedox GmbH",
    "location": "Germany remote",
    "locations": [
      "Germany remote"
    ],
    "employmentType": "permanent",
    "schedule": "full-time",
    "seniority": "experienced",
    "yearsOfExperience": "5-7",
    "occupation": "account_management_commissioned",
    "occupationCategory": "sales_and_business_development",
    "keywords": [],
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-12-01T15:21:53Z",
    "url": "https://jedox.jobs.personio.de/job/2916510",
    "applyUrl": "https://jedox.jobs.personio.de/job/2916510",
    "description": "Was ist Jedox?\nJedox hilft Unternehmen weltweit, eine bessere Zukunft zu planen. Unsere Enterprise Performance Management (EPM)-Software ermöglicht es Finanz...",
    "descriptionSections": [
      {
        "name": "Was ist Jedox?",
        "value": "Jedox hilft Unternehmen weltweit, eine bessere Zukunft zu planen. Unsere Enterprise Performance Management (EPM)-Software ermöglicht es Finanz-, Vertriebs- u..."
      },
      {
        "name": "Deine Aufgaben",
        "value": "Als (Senior) Account Executive übernimmst Du die Verantwortung für den erfolgreichen Ausbau unseres Neukundengeschäfts in Deutschland. Du steuerst den gesamt..."
      },
      {
        "name": "Dein Profil",
        "value": "Du bist kommunikativ, motiviert und ein erfolgsorientierter Teamplayer, der Verantwortung übernimmt und gemeinsam mit Jedox wachsen möchte.\nIdealerweise mind..."
      }
    ],
    "isNew": false
  },
  {
    "source": "personio",
    "company": "jedox",
    "companyToken": "jedox",
    "id": "2907457",
    "title": "Business Development Representative (m/f/d)",
    "department": "Go-to-Market",
    "recruitingCategory": "General: All Stages",
    "subcompany": "Jedox Ltd.",
    "location": "London",
    "locations": [
      "London"
    ],
    "employmentType": "permanent",
    "schedule": "full-time",
    "seniority": "experienced",
    "yearsOfExperience": "2-5",
    "occupation": "financial_products_sales_and_brokerage",
    "occupationCategory": "sales_and_business_development",
    "keywords": [
      "Sales",
      "Sales Development",
      "Business Development"
    ],
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-11-26T10:07:27Z",
    "url": "https://jedox.jobs.personio.de/job/2907457",
    "applyUrl": "https://jedox.jobs.personio.de/job/2907457",
    "description": "What is Jedox?\nAt Jedox, we help businesses plan for a better future. Our Enterprise Performance Management (EPM) software empowers finance, sales, and other...",
    "descriptionSections": [
      {
        "name": "What is Jedox?",
        "value": "At Jedox, we help businesses plan for a better future. Our Enterprise Performance Management (EPM) software empowers finance, sales, and other departments to..."
      },
      {
        "name": "Your Responsibilities",
        "value": "We're looking for a proven BDR with a track record of consistent quota attainment in complex B2B SaaS environments. You will own the outbound motion as your..."
      },
      {
        "name": "Your Profile",
        "value": "We are looking for a commercially minded professional who combines disciplined execution with strategic thinking. You bring proven success in complex B2B Saa..."
      }
    ],
    "isNew": false
  },
  {
    "source": "personio",
    "company": "jedox",
    "companyToken": "jedox",
    "id": "2886399",
    "title": "(Senior) Account Manager (m/w/d)",
    "department": "Go-to-Market",
    "recruitingCategory": "General: All Stages",
    "subcompany": "Jedox GmbH",
    "location": "Germany",
    "locations": [
      "Germany"
    ],
    "employmentType": "permanent",
    "schedule": "full-time",
    "seniority": "experienced",
    "yearsOfExperience": "5-7",
    "occupation": "account_management_commissioned",
    "occupationCategory": "sales_and_business_development",
    "keywords": [
      "Account Management",
      "Customer Growth",
      "Upselling"
    ],
    "salaryMin": null,
    "salaryMax": null,
    "salaryCurrency": null,
    "salaryPeriod": null,
    "salaryText": null,
    "publishedAt": "2026-11-12T13:13:55Z",
    "url": "https://jedox.jobs.personio.de/job/2886399",
    "applyUrl": "https://jedox.jobs.personio.de/job/2886399",
    "description": "Was ist Jedox?\nJedox hilft Unternehmen weltweit, eine bessere Zukunft zu planen. Unsere Enterprise Performance Management (EPM)-Software ermöglicht es Finanz...",
    "descriptionSections": [
      {
        "name": "Was ist Jedox?",
        "value": "Jedox hilft Unternehmen weltweit, eine bessere Zukunft zu planen. Unsere Enterprise Performance Management (EPM)-Software ermöglicht es Finanz-, Vertriebs- u..."
      },
      {
        "name": "Deine Aufgaben",
        "value": "Als Senior Account Manager (m/w/d) betreust du ein Portfolio bestehender Jedox-Kunden und verantwortest deren Up-Sell- und Cross-Sell-Potenziale. Dein Ziel i..."
      },
      {
        "name": "Dein Profil",
        "value": "Erfahrung im Account Management, Customer Success, Consulting oder Solution Advisory mit Leidenschaft für Kommunikation und Beziehungspflege.\nConsultative Se..."
      }
    ],
    "isNew": false
  }
]
```

## Price

Pay per event, no start fee. Prices from the Store page:

- **Job**: $1 per 1,000 ($0.001 each). One job posting returned.

## Related

- [Jobs API: Greenhouse, Lever, Ashby, SmartRecruiters, Personio](../greenhouse-lever-ashby-jobs/): One keyword search across 7,500+ company career pages on five hiring systems.
- [Greenhouse Jobs Scraper](../greenhouse-jobs-search/): Every open job of the companies you name on Greenhouse, only the new ones on a schedule.
- [Ashby Jobs Scraper](../ashby-jobs-search/): Every open job of the companies you name on Ashby, with salary as numbers.
- [SmartRecruiters Jobs Scraper](../smartrecruiters-jobs-search/): Every open job of the companies you name on SmartRecruiters, new ones only on a schedule.
- [Remote Jobs API](../remote-jobs-direct/): Remote jobs straight from company career pages on Greenhouse, Lever and Ashby.
- [All tools in this repository](../README.md#jobs)

## Need a custom version?

For a variant of this tool or a one-off data job, write to pierpaolo.vergati@gmail.com or see [pvergati.github.io](https://pvergati.github.io).
