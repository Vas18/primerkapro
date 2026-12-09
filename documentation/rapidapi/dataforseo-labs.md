> ## Verified 2026-08-29 - NOT SUBSCRIBED, but this is the one to subscribe to FIRST
>
> Every endpoint returns HTTP 401 / `status_code` 40100. Untested: no call has returned data on our
> key, so all field names come from DataForSEO's published schema.
>
> **Why this is the top priority of the six new APIs.** The listing documents **500,000 requests per
> month** (rate-limited 1000/hour) with **no per-use charge**. Our current discovery tool,
> `semrush.mjs`, has **100/month**. That is a 5000x difference for overlapping capability, and it
> would end the "think in seeds, not keywords" rationing that shapes the whole English SEO workflow.
>
> It also carries two things nothing we have does:
> - `ranked_keywords` - EVERY keyword a domain ranks for. `semrush13.mjs keywords` caps at five.
> - `keyword_properties.keyword_difficulty` - a real 0-100 ranking-difficulty score. Every other tool
>   here exposes only advertiser competition, which is not the same thing and the skill says so
>   repeatedly. **Confirm this field arrives populated on the first successful call** - if it does, it
>   closes a documented gap in the toolkit.
>
> **Verify the 500,000/month on the listing page before relying on it.** It is read off the pricing
> block in this doc, not confirmed by us, and a free tier that generous is unusual enough to check.
>
> Endpoints - note the **`/v3` prefix**, which the sibling keyword-research listing does NOT use:
>
> | Path | Tool | Gives |
> |---|---|---|
> | `/v3/dataforseo_labs/keyword_ideas/live` | Keyword_Ideas | same-category keywords, up to 200 seeds per call |
> | `/v3/dataforseo_labs/keyword_suggestions/live` | Keyword_Suggestions | long-tail phrases containing the seed |
> | `/v3/dataforseo_labs/related_keywords/live` | Related_Keywords | related-search graph, walkable by `depth` |
> | `/v3/dataforseo_labs/ranked_keywords/live` | Ranked_Keywords | every keyword a domain ranks for |
> | `/v3/dataforseo_labs/serp_competitors/live` | SERP_Competitors | domains competing for a keyword SET |
>
> All POST, body is a JSON **array** of task objects. `location_name`/`language_name` are full names.
> Metrics sit at `item.keyword_info` for ideas/suggestions but at `item.keyword_data.keyword_info` for
> related/ranked - [`_scripts/dfslabs.mjs`](../../../_scripts/dfslabs.mjs) flattens both. Its `check`
> command diagnoses the subscription.

> **How the endpoint list above was obtained.** The doc as supplied carried no endpoint paths, or the
> wrong ones. RapidAPI's MCP gateway enumerates them for free, with no subscription: POST to
> `https://mcp.rapidapi.com` with headers `x-api-host: <HOST>` and `x-api-key: <rapidApi>`, body
> `{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}`. That is the one thing the MCP blocks
> in these docs are genuinely good for. Use it before guessing paths - guessing cost a round of 404s.

---

# Pricing:
500,000 / Month
Hard Limit
Rate Limit
1000 requests per hour
Bandwidth Platform Fee
10240MB / Month
+ $0.001 per 1MB


# MCP:
{
  "mcpServers": {
    "RapidAPI Hub - DataForSEO Labs": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://mcp.rapidapi.com",
        "--header",
        "x-api-host: dataforseo-labs.p.rapidapi.com",
        "--header",
        "x-api-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c"
      ]
    }
  }
}

# API Endpoits:

curl --request POST \
	--url https://dataforseo-labs.p.rapidapi.com/v3/dataforseo_labs/serp_competitors/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-labs.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"keywords":["phone","watch"],"language_name":"English","limit":10,"location_name":"United States"}]'

curl --request POST \
	--url https://dataforseo-labs.p.rapidapi.com/v3/dataforseo_labs/ranked_keywords/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-labs.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"filters":[["keyword_data.keyword_info.search_volume",">",10]],"language_name":"English","limit":"10","location_name":"United States","target":"dataforseo.com"}]'

curl --request POST \
	--url https://dataforseo-labs.p.rapidapi.com/v3/dataforseo_labs/keyword_ideas/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-labs.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"keywords":["phone","watch"],"language_name":"English","limit":10,"location_name":"United States"}]'

curl --request POST \
	--url https://dataforseo-labs.p.rapidapi.com/v3/dataforseo_labs/related_keywords/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-labs.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"depth":2,"keyword":"phone","language_name":"English","limit":10,"location_name":"United States"}]'

curl --request POST \
	--url https://dataforseo-labs.p.rapidapi.com/v3/dataforseo_labs/keyword_suggestions/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-labs.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"keyword":"phone","language_name":"English","limit":10,"location_code":2840}]'