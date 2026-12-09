> ## Verified against the live API, 2026-08-29 - read this before the vendor copy below
>
> Probed with our free-plan key. The listing is broadly honest for once; these are the parts that
> change how you use it.
>
> 1. **Coverage is the real limit, and checking it costs quota.** The API only knows domains
>    Semrush has built a public profile for. `colorwise.me` and `github.com` return full data;
>    `theconceptwardrobe.com`, `looksformula.com` and `portretpro.ru` all return
>    `404 {"success":false,"error":"NOT_FOUND"}`. **A 404 still decrements the counter.** A 404
>    means "unknown to Semrush", NOT "small site" - do not read it as a competitive signal.
> 2. **One call returns everything.** `/domain-data` is the only endpoint, and its response carries
>    all eleven sections at once, so profiling a domain fully costs exactly one request.
> 3. **"Top organic keywords" is always exactly 5 rows.** It is a teaser, not a keyword export.
>    Its `searchVolume` is a real absolute Semrush figure (`color analysis` = 49,500), NOT the
>    Google Ads bucket that `semrush.mjs` returns - so the two DO independently cross-check, and
>    where they differ the bucketed one is the rounded one.
> 4. **Sections can be withheld per domain** via `"visible": false` - `competitors` was hidden for
>    `colorwise.me` but present (3 items) for `github.com`. Withheld is not zero.
> 5. **`siteAudit` is always empty** for third-party domains; it needs an owned Semrush project.
> 6. **Own 100/month bucket**, separate from `semrush-keyword-magic-tool` and `google-search116`.
>
> Response shape: `{success, data:{domain, overview:{backlinks, competitors, keywords,
> searchTraffic, siteAudit, summary, trafficByCountry, trafficByDevice, trafficJourney,
> visitorEngagement, trafficAi}}}`. `intents` are Semrush codes (0 commercial, 1 informational,
> 2 navigational, 3 transactional). `valueDiffPercent` is a fraction, so `0.0154` is +1.5%.
>
> `trafficJourney.out` is the most under-used field here: it names the sites a competitor's own
> audience leaves for. `trafficAi` gives ChatGPT/Gemini/Perplexity referral traffic, but the
> absolute values are tiny and the history jumps - read direction only.
>
> Traffic figures are clickstream ESTIMATES, not analytics. The ratio between two domains and the
> 6-month trend are trustworthy; the absolute number is indicative.
>
> Wrapped by [`_scripts/semrush13.mjs`](../../../_scripts/semrush13.mjs), which caches every pull to
> `_seo/_cache/domains/<domain>.json` so all its sub-commands re-read one paid request for free.
> Key is `rapidApi` in `keys.json`.

---

curl --request GET \
	--url 'https://semrush13.p.rapidapi.com/domain-data?domain=github.com' \
	--header 'Content-Type: application/json' \
	--header 'x-rapidapi-host: semrush13.p.rapidapi.com' \
	--header 'x-rapidapi-key: 6ad25c799dmsh3f9eecf59620374p1b17b0jsn8c7ae72e674c'

    Last Updated: April 29, 2026
Get a complete 360° view of any domain with one simple API call.
This API delivers rich, structured Semrush-style domain analytics through a single endpoint: /domain-data.

Perfect for developers, SaaS builders, SEO tools, marketers, and agencies who need fast, reliable website intelligence without juggling multiple endpoints.

🔍 What This API Provides
With one request, you can instantly retrieve:

🌐 Domain Overview
Global, country & category ranks
Authority score
Estimated monthly visits
User engagement metrics (avg. visit duration, pages per visit, bounce rate)
📈 Traffic & Audience Insights
Organic vs paid search traffic
Top traffic countries with visit share
Desktop vs mobile device split
🔗 Backlink Intelligence
Total backlinks count
Number of referring domains
🔑 Top Organic Keywords
Keyword ranking position
Search volume
CPC value
Traffic contribution per keyword
Perfect for keyword research, SERP tracking, and competitor gap analysis.

🧠 Competitor Analysis
Top competing domains
Relevance score
Estimated competitor traffic
Quickly understand who you’re competing against and why.

🤖 AI Traffic Sources (Unique Feature)
Track how much traffic comes from AI platforms like:

ChatGPT
Gemini
Claude
Perplexity
DeepSeek
Ideal for AI visibility tracking and modern SEO strategies.

⚡ Why Use This API?
✅ Single endpoint = simple integration
⚡ Fast, developer-friendly JSON response
📊 Enterprise-grade SEO & traffic metrics
🔁 Ideal for dashboards, SaaS apps & internal tools
💰 Cost-effective alternative to expensive SEO tools
🧩 Use Cases
SEO & analytics dashboards
Website valuation tools
Competitor research platforms
Lead scoring & enrichment
AI visibility & traffic analysis
Marketing automation systems
🔄 A Powerful Alternative To
Semrush
Ahrefs
Moz
Similarweb
SpyFu
Ubersuggest
Disclaimer: This is an independent API providing aggregated and publicly available data. It is not affiliated with, endorsed by, or sponsored by Semrush or any other third-party tools mentioned.

🔎 SEO Keywords
SEO API, domain analytics API, website traffic API, Semrush API alternative, domain authority API, backlink checker API, keyword research API, competitor analysis API, website ranking API, traffic analysis API, AI traffic analytics, ChatGPT traffic data, Gemini traffic, Claude traffic, Perplexity traffic, domain intelligence API, SERP data API, marketing analytics API, SaaS SEO API, RapidAPI SEO, website insights API

This Keyword Tool API Find millions of keyword suggestions for your SEO. find Keyword, Volume, CPC (USD), Intent, Keyword Difficulty, SERP Features,Trend.