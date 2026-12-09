> ## Verified 2026-08-29 - NOT SUBSCRIBED, and the pricing is unknown
>
> Every endpoint returns HTTP 401 / `status_code` 40100. Untested on our key.
>
> **This doc carries no pricing block at all - check the listing page before subscribing.** That
> matters more here than elsewhere, because we already have a working SERP tool: `gserp.mjs`
> (google-search116, 1000/month, free). If this one is pay-per-call, it does NOT replace that.
>
> **What would justify it anyway:** `/v3/serp/google/organic/live/advanced` returns the whole SERP as
> typed items, **including `people_also_ask`**. We currently keep a 100/month SerpApi subscription
> alive for exactly one reason - it is the only tool that returns PAA. If PAA works here, `serp.mjs`
> leaves the standard pass entirely. Second benefit: one call covers `depth` results where
> `gserp.mjs` pages ten at a time, so a depth-100 look is 1 request instead of 10.
>
> | Path | Tool | Gives |
> |---|---|---|
> | `/v3/serp/google/organic/live/advanced` | Google_Search_SERP_Advanced | full typed SERP incl. PAA, snippets, ads |
> | `/v3/serp/google/organic/live/regular` | Google_Search_SERP_Regular | organic results only, cheaper |
> | `/v3/serp/google/images/live/advanced` | Google_Images | image SERP |
> | `/v3/keywords_data/google/search_volume/live` | Search_Volume_from_Google_AdWords | raw Keyword Planner volume |
> | `/v3/keywords_data/google_trends/explore/live` | Google_Trends_Explore | relative interest over a date range |
>
> All POST with a JSON array body. Everything on a SERP arrives in ONE `items[]` array discriminated
> by `type`, so one pull answers organic / PAA / feature-composition questions - which is why
> [`_scripts/dfsserp.mjs`](../../../_scripts/dfsserp.mjs) caches the pull and offers `serp`, `paa`,
> `features` and `rank` as four views of it rather than four requests.

> **How the endpoint list above was obtained.** The doc as supplied carried no endpoint paths, or the
> wrong ones. RapidAPI's MCP gateway enumerates them for free, with no subscription: POST to
> `https://mcp.rapidapi.com` with headers `x-api-host: <HOST>` and `x-api-key: <rapidApi>`, body
> `{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}`. That is the one thing the MCP blocks
> in these docs are genuinely good for. Use it before guessing paths - guessing cost a round of 404s.

---

MCP:
{
  "mcpServers": {
    "RapidAPI Hub - DataForSEO rank tracker and SERP": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://mcp.rapidapi.com",
        "--header",
        "x-api-host: dataforseo-dataforseo-rank-tracker-and-serp-v1.p.rapidapi.com",
        "--header",
        "x-api-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c"
      ]
    }
  }
}

API Endpoints:

curl --request POST \
	--url https://dataforseo-dataforseo-rank-tracker-and-serp-v1.p.rapidapi.com/v3/keywords_data/google_trends/explore/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-dataforseo-rank-tracker-and-serp-v1.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"date_from":"2019-01-01","date_to":"2020-01-01","keywords":["iphone","samsung"],"location_name":"United States"}]'

curl --request POST \
	--url https://dataforseo-dataforseo-rank-tracker-and-serp-v1.p.rapidapi.com/v3/keywords_data/google/search_volume/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-dataforseo-rank-tracker-and-serp-v1.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"keywords":["average page rpm adsense","adsense blank ads how long","leads and prospects"],"language_name":"English","location_name":"United States","search_partners":true,"sort_by":"search_volume"}]'