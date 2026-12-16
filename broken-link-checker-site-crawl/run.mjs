// Broken Link Checker: Crawl a Site, Find 404s & Dead Links: run it on Apify and print the results.
//
//   npm install apify-client      (v3 needs Node.js 22.15+; on older Node: npm install apify-client@2)
//   export APIFY_TOKEN=<your Apify API token>
//   node run.mjs
//
// The input is read from input.json, next to this file.
import { readFile } from 'node:fs/promises';
import { ApifyClient } from 'apify-client';

const ACTOR_ID = 'pierpaolo_v80/broken-link-checker-site-crawl';
// Spending cap for this run in US dollars: the Actor stops charging when it is reached.
const MAX_TOTAL_CHARGE_USD = 0.05;

const token = process.env.APIFY_TOKEN;
if (!token) {
    console.error('Set the APIFY_TOKEN environment variable first.');
    process.exit(1);
}

const input = JSON.parse(await readFile(new URL('./input.json', import.meta.url), 'utf8'));

const client = new ApifyClient({ token });
const run = await client.actor(ACTOR_ID).call(input, { maxTotalChargeUsd: MAX_TOTAL_CHARGE_USD });
if (run.status !== 'SUCCEEDED') {
    console.error(`Run did not succeed: ${run.status}`);
    process.exit(1);
}

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(JSON.stringify(item));
