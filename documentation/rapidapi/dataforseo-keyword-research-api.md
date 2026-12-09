> ## Verified 2026-08-29 - NOT SUBSCRIBED, and the worst value of the six. Probably skip.
>
> HTTP 401 / `status_code` 40100 once the correct paths are used. An earlier probe returned
> `404 Endpoint does not exist`, which looked like "subscribed but wrong path" - it was not. This
> listing's paths simply have **no `/v3` prefix**, unlike its sibling `dataforseo-labs`.
>
> **$0.11 per call - the most expensive API in this folder, 2.2x the backlinks price.** Its eight
> endpoints overlap `dataforseo-labs` almost entirely, and labs is documented at 500,000/month free.
> Subscribing to both would be paying eleven cents a call for what the other gives away.
>
> The only three endpoints labs does not also offer:
> - `bulk_keyword_difficulty` - but labs' `keyword_ideas` appears to return `keyword_difficulty`
>   inline, so verify that before paying for this separately.
> - `search_intent` - labs returns `search_intent_info.main_intent` inline too.
> - `historical_keyword_data` - genuinely unique. Worth a one-off call if a historical question ever
>   actually blocks a decision.
>
> | Path (no `/v3`) | Tool |
> |---|---|
> | `/dataforseo_labs/google/keyword_ideas/live` | Keyword_Ideas |
> | `/dataforseo_labs/google/keyword_suggestions/live` | Keyword_Suggestions |
> | `/dataforseo_labs/google/related_keywords/live` | Related_Keywords |
> | `/dataforseo_labs/google/keywords_for_site/live` | Keywords_For_Site |
> | `/dataforseo_labs/google/keyword_overview/live` | Keyword_Overview |
> | `/dataforseo_labs/google/historical_keyword_data/live` | Historical_Keyword_Data |
> | `/dataforseo_labs/google/search_intent/live` | Search_Intent |
> | `/dataforseo_labs/google/bulk_keyword_difficulty/live` | Bulk_Keyword_Difficulty |
>
> No script wraps this, deliberately - `_scripts/dfslabs.mjs` covers the same ground against the free
> listing. If labs turns out not to include difficulty or intent, revisit.

> **How the endpoint list above was obtained.** The doc as supplied carried no endpoint paths, or the
> wrong ones. RapidAPI's MCP gateway enumerates them for free, with no subscription: POST to
> `https://mcp.rapidapi.com` with headers `x-api-host: <HOST>` and `x-api-key: <rapidApi>`, body
> `{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}`. That is the one thing the MCP blocks
> in these docs are genuinely good for. Use it before guessing paths - guessing cost a round of 404s.

---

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

# Pricing:
Requests

$0.11 / use
Rate Limit
2000 requests per minute
Bandwidth Platform Fee
10240MB / Month
+ $0.001 per 1MB