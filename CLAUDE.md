# CLAUDE.md - primerkaPro

primerkapro.ru - a Russian-language service that analyses a person once and then keeps finding clothes for them:
looks from many shops, filtered by the person's profile, budget and sizes, with buy links and paid try-ons.

**Status (2026-12-10): idea under discussion, nothing built.** The full discussion is in
[_development/DISCUSSION-2026-12-09.md](_development/DISCUSSION-2026-12-09.md) - read it before any product or
database work. This file is the short version plus the working rules.

**This repository is PUBLIC** (github.com/Vas18/primerkapro). Nothing secret goes into a tracked file: no keys, no
passwords, no cloud or billing ids, no customer data. They live in `_secrets/keys.json` (gitignored).

## The idea

- **One report, one saved profile** - colour season, body shape, типаж and whatever else matters for choosing clothes.
  Not separate reports as on portretpro.ru.
- **A catalogue of clothes from many shops and brands** - hand-picked and mass-picked items, looks taken from other
  sources, and looks composed from the catalogue by parameters and best match.
- **Looks for the person** - filtered by profile, budget and sizes, with buy links to the shops.
- **Try-ons for credits** - the person sees a chosen look on themselves.
- **Later, for businesses (B2B)** - commercial try-on photos and videos, product-page materials.

Why this shape: a saved profile keeps producing new looks, so people come back. A report is bought once.

## Decided

| Topic | Decision |
|---|---|
| Codebase | This repo, separate from portretpro (`C:\_projects\primerkaPro`) |
| Cloud | Its own Yandex Cloud **organization**, separate from portretpro, so the project can be sold as a whole |
| Database engine | PostgreSQL (with pgvector), not SQL Server |
| Number of databases | One database, split into schemas (`catalog`, `people`, `looks`, `billing`) |
| CMS | No Umbraco |
| Prices | We are not the shop: show a price range and links to several shops |
| Blurred preview | Made WITHOUT running the try-on; the try-on is generated only after payment |
| B2B | Later, not at launch |
| Bots | Telegram and MAX, later, as a channel for try-on orders |
| First step | Copy the clothes data from portretpro's `portretpro.app` database into the new one |

## Catalogue and search (short)

- **Three levels:** Model (the garment: brand, article, facts, embedding) → Variant (one colour) → Offer (one shop
  selling it: link, price, sizes in stock, last checked). Matching one model across shops is a core job: brand +
  maker's article number first, image embedding for candidates otherwise.
- **Add during the copy:** stored role and warmth grade, colour as Lab numbers, palette masks (`GoodSeasonsMask` /
  `AvoidSeasonsMask`, one bit per colour subtype), a sizes table, material composition as columns, a source design
  that expects many shops.
- **Freshness:** re-check an offer only when it is about to be shown or clicked. Scraping a whole catalogue does not
  fit the budget (Scrapfly ~20 credits per product). Partner feeds are not checked yet.
- **Building a look, three layers:** hard filters on columns → ranking by image embeddings → judgment (rules gate,
  then a model or the eye). Embed the flat lay only. Looks are templates with swappable slots, starting from
  portretpro's 3,215 curated outfits.
- **Sizes:** offset per brand + category + gender next to the brand's size chart; show a "likely size", never promise
  fit. The person's own anchors ("M in Zara") beat a measurement from a photo.
- **Kept out of the main tables:** images and raw fetched pages (object storage), price/stock history (partitioned
  table).

## Relation to portretpro.ru

- Same owner, separate product, separate repo, separate cloud organization. portretpro.ru stays on the analysis,
  primerkapro.ru on shopping and looks - two sites on the same search demand must not compete.
- The starting catalogue comes from portretpro's SQL Server database (`portretpro.app`: Products 8,016, ProductModels
  3,159 - all Lamoda, WardrobeItems 4,357, Outfits 3,215, OutfitItems 12,353). The source code that built it
  (`_scripts/looks/_rules.mjs`, `colourFit()`, the `portretpro-look-compose` skill) lives in the portretpro repo at
  `C:\_projects\facepic\facepic.app\facepicapp\facepic`.
- PortretPro buyers already have a finished analysis and could later be imported as ready profiles.

## Repository layout

```
CLAUDE.md          this file
_secrets/          gitignored - keys.json (every API key; see below)
_development/      planning: DISCUSSION-2026-12-09.md, logo/ (drafts + README with what the owner liked),
                   primerka4man/ (social avatar + VK/FB covers)
documentation/     third-party API references (AI providers, scraping, SEO APIs, Yandex Postbox, Yandex Search)
www/               the site (empty so far)
_scripts/          reusable CLI scripts (yc.mjs - Yandex Cloud API helper)
_temp/             gitignored scratch - one-shot scripts, downloads, screenshots
```

## Secrets

- **All keys are in `_secrets/keys.json`.** Read them from there; never ask the owner for a key, never write one into
  a tracked file, a commit message or a script.
- `.gitignore` blocks `_secrets/`, any `keys.json` and any `*authorized_key*.json`. Before every commit, check
  `git status` for anything key-like; the repo is public.
- The file is a copy of portretpro's keys.json. The primerkaPro entries are under the `primerkapro` section.

## Yandex Cloud

- Organization `primerkapro`, cloud `primerkapro`, folder `default`, its own billing account. The ids are in
  `keys.json` → `primerkapro` (`organizationId`, `cloudId`, `folderId`, `billingAccountId`).
- Claude works through the service account **`claude-admin`** (role `admin` on the organization, a billing role on the
  billing account). Its RSA_4096 authorized key is `keys.json` → `primerkapro.yandexCloudServiceAccount`.
- No `yc` CLI is installed. Call the REST API from Node: sign a PS256 JWT with the key (`kid` = key `id`, `iss` =
  `service_account_id`, `aud` = `https://iam.api.cloud.yandex.net/iam/v1/tokens`) → POST it for an IAM token (valid
  ~12 h) → `Authorization: Bearer <token>`. Run node with `--use-system-ca` (antivirus TLS interception on this
  machine). The `private_key` field begins with a "PLEASE DO NOT REMOVE THIS LINE!" line - strip it before signing.
- **Never use portretpro's `yandexCloudServiceAccount` here, and never use this one for portretpro.**
- The owner pays; Claude does not top up or change payment methods.
- Helper: `_scripts/yc.mjs` (`token()`, `api()`, `waitOp()`), run from the repo root with `node --use-system-ca`.

## Email

- **Sending: Yandex Cloud Postbox** (first 2,000 emails a month free). Domain identity `primerkapro.ru` created
  2026-12-10 through the SES-compatible API (`https://postbox.cloud.yandex.net/v2/email/identities`, header
  `X-YaCloud-SubjectToken: <IAM token>`) with Yandex-managed DKIM: two CNAME records at reg.ru, exact values on the
  address page in the console.
- Service account **`postbox-sender`** (role `postbox.sender` on the folder) holds an API key scoped to
  `yc.postbox.send`. SMTP: `postbox.cloud.yandex.net:587` STARTTLS, login = API key id, password = its secret -
  `keys.json` → `primerkapro.postboxSmtp`.
- **admin@primerkapro.ru is a Gmail "send mail as" address** relayed through Postbox SMTP, the same setup as
  admin@portretpro.ru. Postbox sends do not show in Gmail's Sent folder unless Gmail itself sent them.
- **Receiving: ImprovMX forwarding to the owner's Gmail** (MX records at reg.ru). Its free plan is one domain per
  account and portretpro.ru uses the existing one, so primerkapro.ru has its own ImprovMX account.
- SMTP out of the dev machine is blocked (ISP / antivirus); send from code through the Postbox HTTP API instead.
- DNS for primerkapro.ru is at reg.ru (ns1/ns2.reg.ru); Claude has no reg.ru API access, the owner edits the zone.

## Working rules (owner's standing preferences)

- **Reply in English.** Site copy is Russian; code comments are English.
- **Every manual step gets an exact URL plus the clicks on that page**, never "go to the console". Where the URL holds
  an id, say where on screen to copy it from, or fill it in.
- **Ask to confirm, don't hand over a to-do.** If Claude has the access but the action needs approval (a prod write,
  an infra change, anything paid), ask in one line and then do it. The owner's list is only for what Claude cannot do.
- **Paid generation (images, video, scraping credits) needs an explicit go.** A question about the plan is not
  approval. Test in a small round first.
- Plain, short answers. A short dash (-), not an em dash.
- **AI prompts are written in English**, with one line telling the model which language to answer in.
- **Generated images get a unique filename per generation** (CDN caches by URL; there is no purge).
- Transient files go to `_temp/`, never to the repo root.

## Open questions

1. What the blurred preview in the bot is built from.
2. What the single report contains, and what is free.
3. Credit packs and prices.
4. Hosting for primerkapro.ru (the codebase is this repo).
5. Which shop comes second after Lamoda.
6. The schema of the new database - the next piece of work, before the copy.

Not checked yet: partner feeds and their terms; whether affiliate links need Russian ad marking (erid); Telegram's
and MAX's rules for selling digital goods in bots; which shops publish a size-fit summary; the SQL Server Express
memory cap figure.
