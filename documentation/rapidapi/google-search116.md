> ## Verified against the live API, 2026-08-28 - corrections to the text below
>
> Probed with our free-plan key. The vendor copy below is wrong in three places that matter:
>
> 1. **The endpoint is the ROOT path, not `/search`.** `GET /search` returns
>    `{"message":"Endpoint '/search' does not exist"}`. The working call is
>    `GET https://google-search116.p.rapidapi.com/?query=...`.
> 2. **`limit` does nothing.** Whatever you pass (10/20/50/100) Google returns its real page of
>    ~9-10 organic results. Depth comes only from `page`, which advances `start` in tens, and
>    `position` restarts at 1 on every page - absolute rank must be reconstructed as
>    `(page-1)*10 + position`.
> 3. **The response is much richer than documented.** Real top-level keys:
>    `search_term`, `results`, `related_keywords` (Google's own query expansions plus a
>    `spelling_suggestion`), `knowledge_panel`, `ads`, `top_stories`, `next_page`, `next_start`.
>    `results[]` entries can also carry `sitelinks` and `date`.
>
> **There is no People-Also-Ask in this API.** PAA is the one thing only SerpApi returns, which is
> what the 100/month SerpApi allowance in `_scripts/serp.mjs` should be reserved for.
>
> Free plan: **1000 searches/month**. Wrapped by [`_scripts/gserp.mjs`](../../../_scripts/gserp.mjs);
> key is `rapidApi` in `keys.json`.

---

API Overview
Real-Time Google Search API for Authentic SERP Data
Unlock the full potential of your applications with our cutting-edge, real-time Google Search API. Designed to deliver authentic Google Search Results Pages (SERPs) directly from Google, our API ensures that your data is always fresh, accurate, and geo-targeted. Enjoy all the premium features you expect from top-tier competitors—at a fraction of the cost!

Need Higher Limits?
📩 Custom Enterprise Plans Available: If your use case requires more than the highest tier's RPS or quota, we offer custom plans with unlimited RPS and search volume. Pricing is proportionally extrapolated from existing plans — for example, 3× the Mega plan's limits = 3× the Mega plan's price. Contact us using the "Contact Provider" button for a custom plan.

💰 Best price guaranteed — if you find a better price anywhere, just let us know and we'll do our best to match it.

Key Features
Unbeatable Pricing 💰
Get real-time Google SERP data at a cost that’s 5x cheaper than our competitors. Premium features without the premium price tag!

Lightning-Fast Performance ⚡
Experience responses in milliseconds, ensuring that your applications deliver the latest Google Search results quickly and efficiently.

Fresh, Authentic Data 📡
Access genuine Google search results every time—no outdated cached data. Serve your users only the most current and accurate information.

Geo-Targeted Requests 🌍
Fetch SERP data from multiple geographic locations using actual proxy locations—not just the local search domain—for precise targeting and better localization.

Unlimited Paging 📃
Go beyond the first 100 results! Simply adjust the page parameter in your requests to browse unlimited pages of Google Search data.

Direct from Google 🔎
Our API captures real Google Search results—not data from third-party engines—ensuring the integrity and authenticity of your data.

Scalable Infrastructure 🚀
Designed to handle millions of queries daily, our robust infrastructure guarantees reliability and performance even during high-demand periods.

Flexible Query Structuring 🎯
Structure your queries exactly as you would on Google, making integration seamless and adaptable to your specific needs.

Transform your applications with real-time, geo-targeted, and cost-effective access to genuine Google SERP data. Whether you’re building a search analytics tool, a market intelligence platform, or any service that requires up-to-date Google Search results, our API is your gateway to superior data quality and performance.

Experience the future of Google Search data—integrate our Real-Time Google Search API today! 🚀

🔥 1,000 *FREE* Google Search/Month! 🔥 $0.03/1K SERPs **CHEAPEST** Google Search Results API with real-time SERP data and support for multiple countries.

Google Search API Documentation
Introduction
The Google Search API allows you to retrieve Google Search engine results by making requests to the /search endpoint. It supports Google Search pagination, location-based Google Search, Google Search language filtering, and customizable Google Search result limits.

Google Search Endpoint
GET /search
Google Search Query Parameters
Parameter	Required	Default	Type	Description
query	Yes	N/A	String	The Google Search term, e.g., elon musk, adele site:youtube.com
limit	No	10	Number	Google Search results per page (Allowed values: 10, 20, 30, 40, 50, 100)
page	No	1	Number	Page number of the Google Search results. If set, overrides start.
start	No	N/A	Number	Manually set the starting Google Search result index. Ignored if page is set.
country	No	N/A	String	Auto-sets gl (Google Search localization) and proxy_location. Use ISO 3166 A-2 codes, e.g., US, GB, CA, DE.
gl	No	N/A	String	Country for localized Google Search results (overrides country). Format: US, GB, CA, DE, etc.
hl	No	N/A	String	Google Search UI language, e.g., en, fr, de, es, zh-CN, zh-TW.
tbs	No	N/A	String	Google Search time-based filter: qdr:h (last hour), qdr:d (last day), qdr:w (last week), qdr:m (last month), qdr:y (last year), or custom range cdr:1,cd_min:01/01/2023,cd_max:01/31/2023.
lr	No	N/A	String	Language restriction for Google Search results: lang_en, lang_fr, lang_de, etc.
cr	No	N/A	String	Country restriction for Google Search results. Format: countryXX (e.g., countryUS, countryGB).
proxy_location	No	us	String	Proxy region for Google Search requests. Options: us, ca. If omitted, defaults to us.
Supported Google Search Values
gl (Google Search Country Localization)
Use ISO 3166 A-2 country codes for Google Search localization:
US, GB, CA, DE, FR, IN, JP, CN, BR, AU, etc.
Full List

hl (Google Search UI Language)
Use ISO 639-1 language codes for the Google Search interface language:
en, fr, de, es, zh-CN, zh-TW, ja, ko, ar, ru, etc.

lr (Google Search Language Restriction)
Use Google Search's language filter format:
lang_en, lang_fr, lang_de, lang_es, lang_zh-CN, lang_ja, lang_ru, etc.

cr (Google Search Country Restriction)
Format: countryXX, where XX is an ISO 3166 A-2 country code used to restrict Google Search results.
Examples:

countryUS (United States)
countryGB (United Kingdom)
countryCA (Canada)
countryFR (France)
countryDE (Germany)
Google Search Usage
Basic Google Search Example
To perform a Google Search for "Nike" with default settings:

GET /search?query=Nike
Specifying Number of Google Search Results Per Page
To retrieve 50 Google Search results per page:

GET /search?query=Nike&limit=50
Google Search Pagination
To navigate multiple pages of Google Search results using page:

GET /search?query=Nike&limit=20&page=2
This request retrieves the second page of Google Search results, automatically setting start=20 (since limit=20).

To continue paginating through Google Search results, fetch the next_page value from the Google Search API response and pass it as page in the next request:

GET /search?query=Nike&limit=20&page=3
Using the start Parameter for Google Search
If you prefer precise control over Google Search pagination, use start instead of page:

GET /search?query=Nike&limit=30&start=60
> Note: If page is set, it overrides start in the Google Search request.

Country & Language-Based Google Search
Localizing Google Search Results by Country
To fetch Google Search results relevant to Canada, automatically setting gl=CA and proxy_location=ca:

GET /search?query=Nike&country=CA
Forcing a Specific Google Search UI Language
To set the Google Search UI language to French (fr):

GET /search?query=Nike&hl=fr
Restricting Google Search Results to a Specific Language
To only show English-language Google Search results:

GET /search?query=Nike&lr=lang_en
Restricting Google Search Results to a Specific Country
To force Google Search results to come from the UK:

GET /search?query=Nike&cr=countryGB
Using Google Search Time-Based Filters
Searching Google for Recent Content
To find Google Search results from the past week:

GET /search?query=Nike&tbs=qdr:w
Custom Date Range Google Search
To find Google Search results from January 2023:

GET /search?query=Nike&tbs=cdr:1,cd_min:01/01/2023,cd_max:01/31/2023
Google Search Response Format
The Google Search API returns results in JSON format.

Example Google Search Response
{
  "query": "Nike",
  "results": [
    {
      "position": 1,
      "title": "Nike Official Site",
      "url": "https://www.nike.com",
      "description": "Shop the latest Nike products."
    }
  ],
  "next_page": 2,
  "next_start": 10
}
To fetch the next page of Google Search results, use:

GET /search?query=Nike&limit=10&page=2
Google Search Error Handling
If an invalid country code or unsupported parameter is provided in a Google Search request, the API returns an error:

{
  "error": "Invalid country code. Use ISO 3166 A-2 format, e.g., US, CA, GB."
}
If an unsupported language is provided in a Google Search request:

{
  "error": "Invalid language. Use ISO 639-1 codes, e.g., en, fr, de."
}
