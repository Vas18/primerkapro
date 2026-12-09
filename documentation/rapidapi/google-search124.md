> ## Verified 2026-08-29 - NOT SUBSCRIBED, and we do not need it. Skip.
>
> HTTP 403 `{"message":"You are not subscribed to this API."}`.
>
> Priced at **1,000/month then $0.00029/request** - cheap, but a straight duplicate of
> [`google-search116`](google-search116.md), which we are **already subscribed to at the same
> 1,000/month** and which `_scripts/gserp.mjs` already wraps (verified working 2026-08-29: HTTP 200,
> `x-ratelimit-requests-limit: 1000`).
>
> Two endpoints only - `GET /search` and `GET /locations.json` - against google-search116's organic
> results, related keywords, ads and knowledge panel. There is no capability here that we lack.
>
> Worth reconsidering only as a failover if google-search116 degrades, or if we ever exceed 1000 SERP
> calls a month - we currently use around 26. No script wraps it, deliberately.

> **How the endpoint list above was obtained.** The doc as supplied carried no endpoint paths, or the
> wrong ones. RapidAPI's MCP gateway enumerates them for free, with no subscription: POST to
> `https://mcp.rapidapi.com` with headers `x-api-host: <HOST>` and `x-api-key: <rapidApi>`, body
> `{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}`. That is the one thing the MCP blocks
> in these docs are genuinely good for. Use it before guessing paths - guessing cost a round of 404s.

---

# Pricing
1,000 / Month
+ $0.00029
Rate Limit
350 requests per minute
Bandwidth Platform Fee
10240MB / Month
+ $0.001 per 1MB

# MCP:

{
  "mcpServers": {
    "RapidAPI Hub - Google Search": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://mcp.rapidapi.com",
        "--header",
        "x-api-host: google-search124.p.rapidapi.com",
        "--header",
        "x-api-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c"
      ]
    }
  }
}

# API:

curl --request GET \
	--url https://google-search124.p.rapidapi.com/locations.json \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: google-search124.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c'

curl --request GET \
	--url 'https://google-search124.p.rapidapi.com/search?device=desktop' \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: google-search124.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c'