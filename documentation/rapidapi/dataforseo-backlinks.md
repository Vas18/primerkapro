> ## Verified 2026-08-29 - NOT SUBSCRIBED, and this one costs real money
>
> HTTP 403 `{"message":"You are not subscribed to this API."}`. Untested on our key.
>
> **$0.05 per call with no free allowance.** Subscribe only when a link audit is actually on the
> table, not speculatively. It is the only backlink source in the toolkit, but check first whether
> the free one already answers the question: `node _scripts/semrush13.mjs backlinks <domain>` gives
> counts, referring domains and a 6-month trend for nothing. That covers "is their link profile
> strong, and growing or shrinking". Pay here only for what it cannot do: WHICH sites link, WHICH
> pages, what the anchors say, and who links to a competitor but not to us.
>
> **`/backlinks/domain_intersection/live` is the endpoint that earns its five cents** - the sites
> linking to your competitors but not to you. That is an outreach list, the only backlink output that
> turns straight into work.
>
> 22 endpoints; the ones worth knowing - **no `/v3` prefix**:
>
> | Path | Gives |
> |---|---|
> | `/backlinks/summary/live` | totals - but semrush13 gives these free |
> | `/backlinks/referring_domains/live` | who links to them |
> | `/backlinks/backlinks/live` | individual backlinks |
> | `/backlinks/anchors/live` | anchor-text profile |
> | `/backlinks/domain_pages/live` | their best-linked pages |
> | `/backlinks/competitors/live` | link-profile competitors |
> | `/backlinks/domain_intersection/live` | **link gap - the outreach list** |
> | `/backlinks/bulk_spam_score/live` | spam scoring |
> | `/backlinks/index` (GET) | cheap index probe, used by `check` |
>
> Also: `bulk_pages_summary`, `bulk_new_lost_backlinks`, `bulk_backlinks`, `timeseries_summary`,
> `bulk_new_lost_referring_domains`, `available_filters` (GET), `bulk_referring_domains`,
> `timeseries_new_lost_summary`, `referring_networks`, `page_intersection`, `bulk_ranks`,
> `history/live`.
>
> Wrapped by [`_scripts/backlinks.mjs`](../../../_scripts/backlinks.mjs), which **refuses to spend
> without `--confirm`**, caches every result so re-reads are free, and keeps a running spend ledger
> (`node _scripts/backlinks.mjs spend`). Do not remove that guard.
>
> NB the MCP block below is mislabelled in the supplied doc - it names the Keyword Research API host,
> not the backlinks host. The correct host is `dataforseo-backlinks.p.rapidapi.com`.

> **How the endpoint list above was obtained.** The doc as supplied carried no endpoint paths, or the
> wrong ones. RapidAPI's MCP gateway enumerates them for free, with no subscription: POST to
> `https://mcp.rapidapi.com` with headers `x-api-host: <HOST>` and `x-api-key: <rapidApi>`, body
> `{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}`. That is the one thing the MCP blocks
> in these docs are genuinely good for. Use it before guessing paths - guessing cost a round of 404s.

---

# Pricing
$0.05 / use
Rate Limit
2000 requests per minute
Bandwidth Platform Fee
10240MB / Month
+ $0.001 per 1MB

# MCP:
{
  "mcpServers": {
    "RapidAPI Hub - DataForSEO Keyword Research API": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://mcp.rapidapi.com",
        "--header",
        "x-api-host: dataforseo-keyword-research-api.p.rapidapi.com",
        "--header",
        "x-api-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c"
      ]
    }
  }
}