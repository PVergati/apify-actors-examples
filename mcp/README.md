# Use these Apify Actors from an AI assistant (MCP)

The official Apify MCP server exposes Apify Actors as tools to MCP clients. It runs at `https://mcp.apify.com` (Streamable HTTP).

- Choose the Actors with the `tools` query parameter. The list **replaces** the server's default tool set, so add `actors,docs` to the list if you also want the default search and documentation tools.
- Each Actor becomes a tool named `username--actor-name`, for example `pierpaolo_v80/url-to-markdown` becomes `pierpaolo_v80--url-to-markdown`.
- Authentication: sign in with OAuth in the browser on the first connection, or send the header `Authorization: Bearer <APIFY_TOKEN>`.

Source: [Apify MCP server documentation](https://docs.apify.com/platform/integrations/mcp).

## One URL per family

**Site checks & SEO**

```
https://mcp.apify.com?tools=pierpaolo_v80/bulk-url-status-checker,pierpaolo_v80/broken-link-checker-site-crawl,pierpaolo_v80/on-page-seo-audit,pierpaolo_v80/sitemap-url-extractor
```

**Web to Markdown for AI and RAG**

```
https://mcp.apify.com?tools=pierpaolo_v80/website-to-markdown,pierpaolo_v80/url-to-markdown,pierpaolo_v80/pdf-to-markdown
```

**Job listings**

```
https://mcp.apify.com?tools=pierpaolo_v80/greenhouse-lever-ashby-jobs,pierpaolo_v80/greenhouse-jobs-search,pierpaolo_v80/ashby-jobs-search,pierpaolo_v80/smartrecruiters-jobs-search,pierpaolo_v80/personio-jobs-search,pierpaolo_v80/remote-jobs-direct
```

**EU tenders & research papers**

```
https://mcp.apify.com?tools=pierpaolo_v80/eu-tenders-ted-search,pierpaolo_v80/research-papers-search
```

**Files & data**

```
https://mcp.apify.com?tools=pierpaolo_v80/rss-feed-reader-new-items,pierpaolo_v80/bulk-file-downloader-zip,pierpaolo_v80/bulk-http-request-runner,pierpaolo_v80/dataset-merge-dedupe
```

## Client configuration

Most MCP clients accept an `mcpServers` JSON entry. With OAuth (you sign in on first connection):

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com?tools=pierpaolo_v80/url-to-markdown,pierpaolo_v80/website-to-markdown"
    }
  }
}
```

With an API token in the header:

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com?tools=pierpaolo_v80/url-to-markdown,pierpaolo_v80/website-to-markdown",
      "headers": {
        "Authorization": "Bearer <APIFY_TOKEN>"
      }
    }
  }
}
```

Replace the URL with one of the family URLs above, or list the Actors you need.

## Local server (stdio)

For clients that only start local servers, run the same server with npx and pass the token in the `APIFY_TOKEN` environment variable; `--tools` selects the Actors as above:

```json
{
  "mcpServers": {
    "actors-mcp-server": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server",
        "--tools",
        "pierpaolo_v80/url-to-markdown,pierpaolo_v80/website-to-markdown"
      ],
      "env": {
        "APIFY_TOKEN": "<APIFY_TOKEN>"
      }
    }
  }
}
```

Runs started from an MCP client are billed like any other run, at the prices on each tool's Store page.
