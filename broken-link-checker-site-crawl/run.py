"""Broken Link Checker: Crawl a Site, Find 404s & Dead Links: run it on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=<your Apify API token>
    python run.py

The input is read from input.json, next to this file.
"""
import json
import os
from pathlib import Path

from apify_client import ApifyClient

ACTOR_ID = "pierpaolo_v80/broken-link-checker-site-crawl"
# Spending cap for this run in US dollars: the Actor stops charging when it is reached.
MAX_TOTAL_CHARGE_USD = 0.05

token = os.environ.get("APIFY_TOKEN")
if not token:
    raise SystemExit("Set the APIFY_TOKEN environment variable first.")

run_input = json.loads((Path(__file__).parent / "input.json").read_text(encoding="utf-8"))

client = ApifyClient(token)
run = client.actor(ACTOR_ID).call(run_input=run_input, max_total_charge_usd=MAX_TOTAL_CHARGE_USD)
if run is None or run.status != "SUCCEEDED":
    raise SystemExit(f"Run did not succeed: {run.status if run else 'no run'}")

for item in client.dataset(run.default_dataset_id).iterate_items():
    print(json.dumps(item, ensure_ascii=False))
