> ## Verified against the live API, 2026-08-29 - THIS API IS BROKEN, do not plan work around it
>
> Not to be confused with `semrush-keyword-magic-tool.p.rapidapi.com`, which works and is wrapped by
> [`_scripts/semrush.mjs`](../../../_scripts/semrush.mjs). This is a different host with a different
> 100/month bucket, and neither of its endpoints returns data on our key:
>
> - `GET /keyword-research?keyword=...&country=us&language=en` -> **HTTP 500 "Internal Server Error"**
>   on every keyword tried, the vendor's own `ai tools` example included. (500s do not cost quota.)
> - `GET /global-volume?keyword=...` -> **HTTP 200 with an empty envelope**, every time:
>   `{"Keyword Overview":{"global":[],"other":"0"},"Last update":"2026-08-18"}`. Tried with and
>   without `country`, upper and lower case, and `database=` instead of `country=`. (These 200s DO
>   cost quota - each empty response burned one of the 100.)
>
> Do not fish for a working parameter combination; the shapes above are well-formed envelopes with
> nothing inside them, which points at the vendor's upstream scrape, not at our request.
>
> [`_scripts/semrush-magic.mjs`](../../../_scripts/semrush-magic.mjs) exists to make re-testing one
> command (`node _scripts/semrush-magic.mjs check`) rather than a fresh investigation, and to have
> the parsing ready if the vendor fixes it. If `check` ever returns rows, verify the field names
> before trusting a single number, and update both that script's header and this block.
>
> **What to use instead:** `_scripts/semrush.mjs` for keyword universes, volume and seasonality;
> `_scripts/semrush13.mjs keywords <domain>` for absolute (unbucketed) volumes on a domain's top 5.
> The one thing a working `/global-volume` would add that nothing else here has is per-country
> volume for a single phrase across databases - which is why the script is worth keeping.
>
> Key is `rapidApi` in `keys.json`.

---

API Overview
Keyword Magic Tool. Find millions of keyword suggestions for your SEO.

Keyword Magic Tool
Enter a topic and get your list of best keywords for you. Keyword Research with This Api — it’s easy as 1, 2, 3!

There are several key metrics available for every keyword, including: monthly search volume, 12-month search trend, keyword difficulty, keyword intent, average cost-per-click (CPC) price, competitive density, SERP features, number of organic results, and last update.

Where does the API fit within my keyword research workflow?

With just a single seed keyword, the tool allows you to generate keywords within your niche (including long-tail keywords across specific subgroups). This allows you to target wider paid and organic audiences, as our in-depth guide explains.

**What filters can I use to narrow down search? **

filter broad match, phrase match, exact match, and related keywords, as well as: question-only keywords, monthly search volume, keyword difficulty, keyword intent, CPC average, word count, competitive density, SERP features, and SERP results.There is also the option to include or exclude certain keywords.

For which geographic databases are keyword data and metrics available?

Detailed keyword data is available for 100 countries, including: the United States, India, Brazil, France, the United Kingdom, Spain, Germany, Italy, Canada, Poland, and Russia.

curl --request GET \
	--url 'https://semrush-magic-tool.p.rapidapi.com/keyword-research?keyword=ai%20tools&country=us&language=en' \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: semrush-magic-tool.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c'

    curl --request GET \
	--url 'https://semrush-magic-tool.p.rapidapi.com/global-volume?keyword=email%20marketing&country=us' \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: semrush-magic-tool.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c'