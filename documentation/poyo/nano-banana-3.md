# Nano Banana 3 Image Generation (PoYo)

> Sources (read 2026-12-09): https://docs.poyo.ai/api-manual/image-series/nano-banana-3.md ·
> https://poyo.ai/models/nano-banana-3 · https://docs.poyo.ai/api-manual/task-management/status.md ·
> https://docs.poyo.ai/api-manual/task-management/webhooks.md
> Index of all PoYo docs: https://docs.poyo.ai/llms.txt
>
> This file was written from those pages, not copied from them. Field names, enums and numbers are exact.

Google's Nano Banana 3 (released 2026-12-08). One model id covers text-to-image, editing with reference images,
mask editing, transparent PNG output and web-search grounding. Asynchronous: submit returns a `task_id`; poll
[Query Task Status](https://docs.poyo.ai/api-manual/task-management/status) or pass a `callback_url`.

## Model

* **nano-banana-3** - the only id. There is no `-edit`, `-pro` or `-official` variant: editing is the same id plus
  `image_urls`. (The pricing page's FAQ says a future "Nano Banana 3 Pro" would get its own page.)

## Submit

`POST https://api.poyo.ai/api/generate/submit`
Header: `Authorization: Bearer YOUR_API_KEY` (keys: https://poyo.ai/dashboard/api-key), `Content-Type: application/json`.

Body: `model` (required), `callback_url` (optional), `input` (required). Top level and `input` both have
`additionalProperties: false` - an unknown field is rejected.

### `input` fields

| Field | Type | Required | Default | Values / notes |
|---|---|---|---|---|
| `prompt` | string | yes | - | 3-20,000 characters (after trim) |
| `image_urls` | string[] | no | - | 1-14 public http(s) URLs; pass an array even for one image. With `mask_url`, `image_urls[0]` is the image being edited. Google's guidance: up to 10 object + up to 4 character references. Playground UI: JPEG/PNG/WebP, up to 10 MB each (not stated in the API manual) |
| `mask_url` | string | no | - | Public URL of a lossless binary black-and-white PNG. Requires `image_urls`. Must match the EXIF-oriented size of `image_urls[0]`. White (>127) = edit, black = keep |
| `size` | string | no | `auto` | `auto`, `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, `21:9`, `4:1`, `1:4`, `8:1`, `1:8`. `auto` works for generation and editing alike |
| `resolution` | string | no | `1K` | `1K`, `2K`, `4K`, `8K` (uppercase). 8K is JPEG only. 1:1 at 8K = 8192x8192; 16:9 at 8K = 10880x6120 |
| `background` | string | no | `auto` | `auto`, `transparent`, `opaque`. `transparent` needs 1K/2K/4K + `output_format: png` and returns RGBA |
| `output_format` | string | no | `png` (1K-4K), `jpeg` (8K) | `png`, `jpeg`. **No `webp`** (unlike gpt-image-2.5/2.6 on PoYo) |
| `enable_web_search` | boolean | no | `false` | Grounds the image in web search results |

### Examples

```json
{
  "model": "nano-banana-3",
  "callback_url": "https://your-domain.com/callback",
  "input": { "prompt": "A warm sunlit studio portrait of an orange cat", "size": "auto", "resolution": "1K", "output_format": "png" }
}
```

```json
{
  "model": "nano-banana-3",
  "input": {
    "prompt": "Keep the person; replace the background with a plain white studio backdrop",
    "image_urls": ["https://example.com/reference.jpg"],
    "size": "auto", "resolution": "1K", "output_format": "jpeg"
  }
}
```

```json
{
  "model": "nano-banana-3",
  "input": {
    "prompt": "Replace the white area of the mask with a blue ceramic mug",
    "image_urls": ["https://example.com/base.png"],
    "mask_url": "https://example.com/mask.png",
    "resolution": "1K"
  }
}
```

```json
{
  "model": "nano-banana-3",
  "input": { "prompt": "A banana mascot sticker", "size": "1:1", "resolution": "1K", "background": "transparent", "output_format": "png" }
}
```

```json
{
  "model": "nano-banana-3",
  "input": { "prompt": "A weather infographic for Tokyo this weekend", "enable_web_search": true, "size": "auto", "resolution": "1K", "output_format": "png" }
}
```

### Response

```json
{ "code": 200, "data": { "task_id": "task-unified-1796812200-uyujaw3d", "status": "not_started", "created_time": "2026-12-09T10:30:00" } }
```

Errors: `{ "code": 400, "error": { "message": "...", "type": "invalid_request_error" } }` (401 -> `authentication_error`).
**Some validation errors come back as HTTP 200 with `code: 400` in the body - always check `code`.**
Codes: 200, 400, 401, 402 (no credits), 403, 404, 408, 429 (rate limit), 500, 502 (upstream), 503.

## Query task status

`GET https://api.poyo.ai/api/generate/status/{task_id}` (same Bearer header).

`data`: `task_id`, `status`, `credits_amount`, `files[]` (`file_url`, `file_type` = `image`|`video`|`3d`|`other`; optional
`label`, `format`, `content_type`, `file_name`, `file_size`), `created_time`, `progress` (0-100), `error_message`.

`status`: `not_started` -> `running` -> `finished` | `failed`. Poll every 2-5 s; back off on 429/5xx.
Status-endpoint errors use `{ "detail": "..." }` (401, 403 = another user's task, 404, 429, 500, 502).

One output image per request. Link lifetime: the status page says 3 days, the schema says `file_url` is valid for
24 hours - **treat it as 24 h** and copy the file to our storage at once.

## Callback

When `callback_url` is set, PoYo POSTs the task object (the status `data` fields, unwrapped) on `finished` or `failed`.
Headers `X-Webhook-Timestamp`, `X-Webhook-Signature` = base64(HMAC-SHA256(`task_id + "." + timestamp`, webhook key));
key from `GET /api/api-keys/webhook-secret`, rotate with `POST /api/api-keys/webhook-secret/rotate`; reject
timestamps older than 300 s. HTTPS only, public host, URL <= 2048 chars, answer 2xx within 30 s. Up to 5 retries,
backoff from ~60 s to 10 min.

## Price (poyo.ai/models/nano-banana-3, 2026-12-09)

1 credit = $0.005. Per output image, generation and editing the same:

| Resolution | Credits | USD |
|---|---|---|
| 1K | 4 | $0.02 |
| 2K | 6 | $0.03 |
| 4K | 10 | $0.05 |
| 8K | 30 | $0.15 |

Reference images, masks, transparency and web search cost nothing extra. Failed tasks are refunded automatically.
Top-ups of $500 / $1,250 add +5% / +10% credits. PoYo's latency figures: ~12-18 s at 1K, ~18 s at 2K, ~24 s at 4K,
~42 s at 8K. Outputs carry SynthID and C2PA.

---

## PortretPro notes (added 2026-12-09)

- Our id: `poyo--nano-banana-3` (strict: `strict--poyo--nano-banana-3`). `PoyoService` strips `poyo--` and sends `model`,
  `prompt`, `size` (= AspectRatio, default `3:4`), `resolution` (= Resolution, default `1K`) and `image_urls`
  (= reference URLs, all of them - the 14-image cap is not enforced in code).
- Since 2026-12-09 `PoyoService` also sends, for `nano-banana-3*`: `background` (= `ExpressRequest.Background`),
  `output_format` (from `ResponseFormat`, `png`/`jpeg` only, `webp` dropped, forced `jpeg` at 8K) and `mask_url` (only
  together with reference images) - the same branch gpt-image-2.5/2.6 use.
- Not wired: `enable_web_search` - set it through a prompt node's `providerParams.poyo` if a step needs it.
- Polling budget in `PoyoService` is 36 x 5 s = 3 min - enough for 8K (~42 s).
- Against Evolink (`evolink--gemini-nano-banana-3`, see `../evolink/nano-banana-3.md`): PoYo is cheaper (1K $0.02 vs $0.031,
  8K $0.15 vs $0.307), does not bill input images, but keeps links for 24 h (Evolink ~7 days) and has no
  `thinking_level` / `image_search`.
