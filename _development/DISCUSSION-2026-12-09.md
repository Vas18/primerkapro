# primerkapro.ru - discussion summary, 2026-12-09

Status: an idea under discussion. Nothing is built, nothing is decided beyond what section 2 lists.

## 1. The idea

A service that analyses a person once and then keeps finding clothes for them.

- **One report, one saved profile** - colour season, body shape, типаж and whatever else matters for choosing
  clothes. Not separate reports as on portretpro.ru.
- **A catalogue of clothes from many shops and brands** - hand-picked and mass-picked items, looks taken from other
  sources, and looks composed for us from the catalogue by parameters and best match.
- **Looks for the person** - filtered by their profile, budget and sizes, with buy links to the shops.
- **Try-ons for credits** - the person sees a chosen look on themselves.
- **Later, for businesses** - commercial try-on photos and videos, and product-page materials.

Why it is a better shape than separate reports: a saved profile keeps producing new looks, so people have a reason to
come back. A report is bought once.

## 2. Decided in this discussion

| Topic | Decision |
|---|---|
| Database engine | PostgreSQL, not SQL Server |
| Number of databases | One database, split into schemas |
| CMS | No Umbraco in the new project |
| Prices | We are not the shop: show a price range and links to several shops |
| Blurred preview | Made WITHOUT running the try-on, as portretpro.ru does. The try-on is generated only after payment |
| B2B | Later, not at launch |
| Bots | Telegram and MAX, later, as a channel for try-on orders |
| First step | Copy the clothes data from `portretpro.app` into the new database |

## 3. The catalogue

### What exists today (portretpro.app, SQL Server 2022)

| Table | Rows |
|---|---|
| Products (one colour of one model) | 8,016 |
| ProductModels | 3,159 - all from Lamoda |
| WardrobeItems (the facts about a piece) | 4,357 |
| Outfits | 3,215 |
| OutfitItems | 12,353 |

`WardrobeItems` already holds about 35 facts per piece: category, silhouette, fabric, formality, length, neckline,
age range, body-shape masks, типаж masks and more.

### Three levels instead of two

A model can be sold in several shops, so:

- **Model** - the garment itself: brand, article, facts, embedding.
- **Variant** - one colour of it.
- **Offer** - one shop selling that variant: link, price, sizes in stock, date last checked.

Matching the same model across shops becomes a core job. Brand plus the maker's article number does it when the shop
publishes one. Otherwise the image embedding proposes candidates.

### Columns to add during the move

The copy is the cheap moment to add what the current tables lack:

- **Role and warmth grade, stored.** Today they are computed in JavaScript on every run (`_scripts/looks/_rules.mjs`),
  so they cannot be indexed.
- **Colour as Lab numbers** (lightness, green-red, blue-yellow) next to the hex string. Numbers can be range-queried
  and give "close colours", warm / cool and light / dark as plain filters.
- **Palette masks** - two integers per product, one bit per colour subtype (12 subtypes): `GoodSeasonsMask` and
  `AvoidSeasonsMask`. Built by running the existing `colourFit()` against all 12 palettes at ingest. Footwear and
  accessories stay exempt.
- **A sizes table** instead of sizes inside JSON.
- **Material composition** as columns.
- **A source design that expects many shops.**

### Keeping it fresh

- Re-reading a whole large catalogue by scraping does not work: Scrapfly costs about 20 credits per product and the
  plan is 200,000 credits a month, so roughly 10,000 product reads a month.
- A price range tolerates old prices, so the whole catalogue does not need re-reading.
- **Re-check an offer only when it is about to be shown in a look or clicked.** A dead link is what the visitor
  notices; several offers per model give a fallback.
- Partner feeds from affiliate networks may give price, stock, sizes and tracked buy links without scraping. Not
  checked - see section 9.

## 4. Search and matching

Building a look has three layers. Vectors fit only the middle one.

| Layer | What it does | Tool |
|---|---|---|
| 1. Hard filters | gender, role, season grade, stock, size, price, formality, avoid-colours, shape masks | plain columns and indexes |
| 2. Ranking | similar piece, same style, cheaper substitute, same item in another shop | image embeddings |
| 3. Judgment | does the whole look work on this person | the rules gate, then a model or the eye on the top 20 |

- **An embedding** is a long list of numbers a model produces from a picture; pictures that look alike get lists
  that are close. It finds items LIKE a piece. Completing a look needs items UNLIKE it that go with it, which comes
  from the rules and from what is worn together in the outfits.
- **Embed the flat lay only** - the item alone on a plain background, in our one house style. On-person photos put
  the model, the pose and the other clothes into the numbers. Every product must be embedded from the same kind of
  picture, which matters more with several shops.
- **A product with parts** (a suit) gets one embedding per part.
- **The other photos have other uses:** worn-with photos say what goes with what, on-person photos show length and
  fit, detail shots show the fabric.
- **Looks as templates with swappable slots.** Start from the 3,215 curated outfits and swap a piece for budget,
  size or stock. More reliable than composing from nothing, and the existing gate checks the result.

The skill that does this today, `portretpro-look-compose`, does query the database, but SQL filters only gender,
active and in stock; everything else runs in JavaScript after loading every row. Fine at 8,000 products, not at
100,000.

## 5. Database

### Why PostgreSQL

- **SQL Server 2025 Express is capped** at about 1.4 GB of memory for data (figure from memory, not re-checked). A
  million embeddings are about 3 GB before any index.
- **Its fast vector index was still marked preview** in the latest Microsoft posts found (March 2026).
- **PostgreSQL has no caps and no licence.** The pgvector extension keeps the embedding in the same table as the
  product, so one query filters and ranks by similarity. A million vectors is a small load on a server with 8-16 GB.
- **Our queries filter first.** Gender, role, season and price cut a million rows to a few thousand; similarity over
  a few thousand rows is exact and fast even without the vector index.
- **Shop attributes are a different bag per shop,** and PostgreSQL indexes inside JSON columns.
- **EF Core works with it,** including the vector column.

### What it costs

- A second database engine: its own backups and a different SQL dialect. The look scripts use `sqlcmd` and T-SQL and
  need porting, not copying.
- A fresh install on a current version. PostgreSQL 15 is on the dev machine but nothing uses it. pgvector on Windows
  needs a build step or Docker.

### Layout

One database, schemas such as `catalog`, `people`, `looks`, `billing`. The core query joins a person's profile to
the catalogue and the looks, and PostgreSQL does not join across separate databases without extra machinery.

Kept out of the main tables:

- **Images** - object storage, as now.
- **Raw feed files and fetched pages** - object storage. Large and disposable.
- **Price and stock history** - its own partitioned table.

Schemas also allow backing up `people` (irreplaceable) more often than `catalog` (rebuildable).

## 6. Sizes

- One ratio per brand is too coarse: a brand's coats and jeans run differently. Store an offset per **brand,
  category and gender** ("runs one size small") next to the brand's own size chart in centimetres.
- Do not promise fit. Show a "likely size".
- Sources, weakest to strongest:
  1. **Shop reviews** - some shops show a fit summary on the product page. Our Lamoda reader does not capture one
     today.
  2. **The person's own anchors** - "I wear M in Zara" is worth more than a measurement from a photo.
  3. **Our own users** - a two-tap "did it fit?" after a purchase.
- A look is only useful if every piece is in stock in the person's size, so stock is needed per size.

## 7. Telegram and MAX bots

Why it matters: a channel cannot write to its readers one by one, a bot can write to anyone who pressed Start. The
"Try on me" tap turns an anonymous reader into a person we hold a photo of and can write to.

### The flow

1. A channel post - a look video, the pieces, the prices - carries a "Try on me" button. The link holds the look's id
   and the post's id, so the bot knows what was asked for and each post can be measured.
2. First time: the person agrees to photo storage and to receiving offers, confirms they are an adult, and sends one
   full-body photo. The bot checks it and asks again if it fails. The photo is stored.
3. The bot shows a **blurred preview, made without running the try-on**.
4. The person buys credits for N try-ons. Only now is the try-on generated.
5. The result comes with the buy links.
6. From then on the bot sends only items and looks that fit this person.

Because nothing is generated before payment, people who do not proceed cost nothing, and neither do the pushes.

### Points to hold

- **Push frequency** - one or two personal messages a week is about the ceiling before people mute the bot.
- **One photo is a thin profile** - a full-body phone photo gives a rough shape and a weak colour read. "Only what
  suits you" starts modest and sharpens with a face photo or the site report.
- **Misuse** - photos of other people, photos of minors. Underwear and swimwear stay out of bot try-ons.
- **Build it once** - try-on as a service the site calls; Telegram and MAX as thin front ends on the same profile
  and the same credits.
- **Content** - the SMM look videos already exist as a format; each becomes a post with a button.

## 8. B2B (later)

- The service: commercial try-on photos and videos, product-page materials, at a lower cost than a shoot.
- The route to it: promote brands' products in our looks, so businesses see the activity.
- Preparation that costs almost nothing: send every buy click through our own redirect and count per brand - looks
  its items appeared in, views, clicks, try-ons. Those numbers are the pitch.
- What makes it a different business: a different buyer, exact-garment fidelity (logos, prints), a crowded market.
  Test with one landing page and manual delivery before building anything.

## 9. Risks and what is not checked

Risks:

- **Catalogue freshness** is the hard problem, more than search.
- **Buy-button income is thin** - commission is paid only on items people keep, and fashion returns are high. The
  report and the try-on credits carry revenue for a long time.
- **Scope** - the analysis, a shopping service with a live catalogue, bots and B2B are several products for one
  person. They need an order.
- **Two sites on the same search demand** - keep portretpro.ru on the analysis and primerkapro.ru on shopping and
  looks. PortretPro buyers already have a finished analysis and could be imported as ready profiles.

Not checked:

- Which shops offer partner feeds, and on what terms.
- Whether affiliate buy links need Russian ad marking (erid).
- Telegram's current rule on selling digital goods in bots (as recalled: only for its Stars currency), and what MAX
  allows.
- Which shops publish a size-fit summary from reviews.
- The SQL Server 2025 Express memory cap figure.

## 10. Open questions

1. What the blurred preview in the bot is built from.
2. What the single report contains, and what is free.
3. Credit packs and prices.
4. Where primerkapro.ru is hosted, and whether it is a separate codebase.
5. Which shop comes second after Lamoda.
6. The schema of the new database - the next piece of work, before the copy.
