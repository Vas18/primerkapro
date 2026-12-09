> ## Verified against the live API, 2026-08-29 - BLOCKED: the key is not subscribed
>
> All four endpoints return **HTTP 401 / `status_code` 40100** with `x-ratelimit-requests-limit: 0`.
> That header is RapidAPI's signature for "this key has no plan on this API" - the working hosts
> (`semrush13`, `semrush-keyword-magic-tool`) report `limit: 100` instead.
>
> **The DataForSEO login URL in the error body is a red herring.** The message reads
> `"You are not Authorized... Your Login Information Here: https://app.dataforseo.com/login"`, which
> sends you off to create a DataForSEO account. That is not the problem and would not fix it - we
> reach DataForSEO *through* RapidAPI and never hold DataForSEO credentials of our own.
>
> **Fix:** open the DataForSEO Search Volume listing on rapidapi.com, Subscribe on the free tier
> with the account that owns the `rapidApi` key in `keys.json`, then run
> `node _scripts/dataforseo.mjs check`. Nothing else is needed - no new key, no config change.
>
> ### Why this is worth unblocking - it should become the default volume tool
>
> It is the only source in the toolkit that takes **many keywords in one request** (DataForSEO caps
> a task at 1000; the script batches at 700). Every other tool here spends a request per seed or per
> phrase, which is what makes the 100/mo budgets bite. Re-pricing a whole keyword map becomes one
> call. The split that follows: **`semrush.mjs` for DISCOVERY** (what phrases exist around a topic),
> **`dataforseo.mjs` for MEASUREMENT** (how big are these specific phrases).
>
> The four endpoints and what each is for:
>
> | Endpoint | Gives you | Use when |
> |---|---|---|
> | `/keywords_data/clickstream_data/dataforseo_search_volume/live` | Google volume corrected by clickstream (`use_clickstream:true`), CPC, competition, 12-month curve | **the default** |
> | `/keywords_data/clickstream_data/global_search_volume/live` | one keyword, volume split PER COUNTRY | is this phrase US or worldwide? nothing else answers this |
> | `/keywords_data/clickstream_data/bulk_search_volume/live` | volume only, no CPC or curve | screening a long list down cheaply |
> | `/keywords_data/bing/search_volume/live` | Bing instead of Google | rarely - `keywords.mjs` already does Bing free via Webmaster |
>
> All four are **POST** with a JSON **array** of task objects, not a bare object. `location_name`
> and `language_name` are full names (`"United States"`, `"english"`), not codes. `global_search_volume`
> takes no location, and `bulk_search_volume` takes no language.
>
> Envelope: `{status_code, status_message, cost, tasks:[{status_code, result:[...]}]}`. **DataForSEO
> returns HTTP 200 with a non-20000 `status_code` on real errors**, at both the top level and per
> task, so checking the HTTP status alone is not enough - the script checks all three.
>
> **The per-row field names (`search_volume`, `cpc`, `competition_index`, `monthly_searches[]`) come
> from DataForSEO's published API, not from a response on our key.** Verify them against a real
> payload (`--json`) the first time `check` passes, and correct this block and the script header.
>
> Wrapped by [`_scripts/dataforseo.mjs`](../../../_scripts/dataforseo.mjs), which caches at the
> KEYWORD level to `_seo/_cache/dataforseo/<endpoint>/<location>.json` - only the keywords missing
> from the store go into a live request, so a keyword any earlier batch pulled is free forever.
>
> ### On the MCP block below
>
> The `mcp-remote` config is a working alternative transport, not extra capability - it reaches the
> same four endpoints. It is deliberately **not** wired into this repo: an MCP server gets no keyword
> cache, no quota accounting, and no batching, so on a 100/mo budget it would spend the allowance
> faster than the script for the same answers. Add it only for genuinely exploratory poking, and
> note it needs a Claude Code restart to appear. The `x-api-key` in it is the same `rapidApi` key,
> which is also why the block below should never be copied into a tracked config file.

---

MCP:
{
  "mcpServers": {
    "RapidAPI Hub - DataForSEO Search Volume": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://mcp.rapidapi.com",
        "--header",
        "x-api-host: dataforseo-search-volume1.p.rapidapi.com",
        "--header",
        "x-api-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c"
      ]
    }
  }
}

API Endpoints:
curl --request POST \
	--url https://dataforseo-search-volume1.p.rapidapi.com/keywords_data/bing/search_volume/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-search-volume1.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"location_name":"United States","language_name":"english","keywords":["tom and jerry","silicon valley","spider man"],"device":"all","date_from":"2024-01-01","date_to":"2020-04-15","search_partners":false}]'

    curl --request POST \
	--url https://dataforseo-search-volume1.p.rapidapi.com/keywords_data/clickstream_data/bulk_search_volume/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-search-volume1.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"location_name":"united states","keywords":["you tube","youtube","youtub"]}]'

    curl --request POST \
	--url https://dataforseo-search-volume1.p.rapidapi.com/keywords_data/clickstream_data/dataforseo_search_volume/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-search-volume1.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"location_name":"united states","language_name":"english","keywords":["buy laptop","cheap laptops for sale","purchase laptop"],"use_clickstream":true}]'

    curl --request POST \
	--url https://dataforseo-search-volume1.p.rapidapi.com/keywords_data/clickstream_data/global_search_volume/live \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: dataforseo-search-volume1.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c' \
	--data '[{"keywords":["you tube","youtube","youtub"]}]'