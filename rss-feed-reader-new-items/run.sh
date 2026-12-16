#!/usr/bin/env bash
# RSS Feed Reader: RSS, Atom & JSON Feeds, Only New Items: run it on Apify with curl and print the results as a JSON array.
#
#   export APIFY_TOKEN=<your Apify API token>
#   ./run.sh            (or: ./run.sh | jq .)
#
# The input is read from input.json, next to this file. The token travels in the
# Authorization header, never in the URL. This endpoint waits for the run to finish,
# up to 300 seconds; maxTotalChargeUsd caps the cost of the run in US dollars.
set -euo pipefail
: "${APIFY_TOKEN:?Set the APIFY_TOKEN environment variable first.}"
cd "$(dirname "$0")"

curl -sS --fail-with-body -X POST \
  "https://api.apify.com/v2/acts/pierpaolo_v80~rss-feed-reader-new-items/run-sync-get-dataset-items?maxTotalChargeUsd=0.05" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  --data @input.json
