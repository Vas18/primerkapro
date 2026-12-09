# Google - Nano Banana 3 (Kie)

> Sources (read 2026-12-09): https://docs.kie.ai/market/google/nano-banana-3.md ·
> https://kie.ai/nano-banana-3 · https://docs.kie.ai/market/common/get-task-detail.md
>
> This file was written from those pages, not copied from them. Field names, enums and numbers are exact.

Google's Nano Banana 3. One model id covers text-to-image and editing with reference images (`image_input`).
Asynchronous: createTask returns a `taskId`; poll `recordInfo` or pass `callBackUrl`.

**Availability is not settled.** The kie.ai model page shows a "now live" banner, but its FAQ still answers "Not yet"
to "Is the Nano Banana 3 API available on Kie.ai?". The API manual reads as released. Run one paid call before
putting it in a chain.

## Model

* **nano-banana-3** - the only id (also the default). No `google/` prefix, no `-edit` variant.
  The model page also says `gemini-nano-banana-3`; that is Google's / Evolink's name, not Kie's.

## Create task

`POST https://api.kie.ai/api/v1/jobs/createTask`
Header: `Authorization: Bearer YOUR_API_KEY`.

Body: `model` (required), `callBackUrl` (optional, recommended), `input` (required).

### `input` fields

| Field | Type | Required | Default | Values / notes |
|---|---|---|---|---|
| `prompt` | string | yes | - | up to 20,000 characters |
| `image_input` | string[] | no | `[]` | up to 14 URLs (Google's guidance: up to 10 object + up to 4 character images). JPEG, PNG, WEBP; up to 50 MB each. URLs of uploaded files, not file contents |
| `aspect_ratio` | string | no | `auto` | `1:1`, `2:3`, `3:2`, `1:4`, `4:1`, `3:4`, `4:3`, `4:5`, `5:4`, `1:8`, `8:1`, `9:16`, `16:9`, `21:9`, `auto` (`auto` = the input image's ratio, or 1:1 with no input) |
| `resolution` | string | no | `1K` | `1K`, `2K`, `4K`, `8K` (tiers by pixel area; 1:1 = 1024 / 2048 / 4096 / 8192 px square; 16:9 at 8K = 10880x6120) |
| `background` | string | no | `auto` | `auto`, `transparent`, `opaque`. `transparent` returns a PNG with alpha. With `transparent`/`opaque`, reference images must be PNG or JPEG |

**Not in the Kie schema:** `output_format` (transparent -> PNG, otherwise usually JPEG; read the type from the file),
a mask field, web search / image search, `thinking_level`. The model page lists those, but they are Google Gemini API
parameters and the Kie API manual does not take them.

### Example

```json
{
  "model": "nano-banana-3",
  "callBackUrl": "https://your-domain.com/api/callback",
  "input": {
    "prompt": "A hand-drawn travel map of a small coastal town at golden hour ...",
    "image_input": [],
    "aspect_ratio": "4:3",
    "resolution": "2K",
    "background": "auto"
  }
}
```

### Response

```json
{ "code": 200, "msg": "success", "data": { "taskId": "7f3c2a9e5b1d4c8fa6e0b2d9c4a1f357" } }
```

HTTP status is 200 even when the request fails - check `code`. Codes: 200, 401 (bad key), 402 (no credits), 404,
408 (no result for >10 min), 422 (validation), 429 (rate limit), 433 (undocumented), 455 (maintenance), 500,
501 (generation failed), 505 (feature disabled).

## Query task

`GET https://api.kie.ai/api/v1/jobs/recordInfo?taskId=...` (Bearer).

`data`: `taskId`, `model`, `state`, `param` (JSON string; its `input` is again a JSON string), `resultJson` (JSON string:
`{"resultUrls":["..."]}`), `failCode`, `failMsg`, `costTime` (s), `createTime`, `completeTime` (Unix ms), `creditsConsumed`.

`state`: `waiting`, `queuing`, `generating`, `success`, `fail`. Poll from 2-3 s with backoff (callback preferred).
Generated files are kept for 14 days.

## Callback

POST to `callBackUrl` when the task ends. Success `code: 200`; failure `code: 501` with `data.failCode` / `data.failMsg`.
`data`: `taskId`, `model`, `state`, `param`, `resultJson` (success only), `failCode`/`failMsg` (fail only),
`creditsConsumed` (0 on failure), `costTime`, `createTime`, `completeTime`, `updateTime`.
Signature verification: https://docs.kie.ai/common-api/webhook-verification.

## Price (kie.ai/nano-banana-3, 2026-12-09)

Per output image (1 credit = $0.005, implied by the page):

| Resolution | Credits | USD |
|---|---|---|
| 1K | 4 | $0.02 |
| 2K | 6 | $0.03 |
| 4K | 9 | $0.045 |
| 8K | 18 | $0.09 |

Large top-ups add ~10% credits.

---

## PortretPro notes (added 2026-12-09)

- Our id: `kie--nano-banana-3` (strict: `strict--kie--nano-banana-3`). `KieService.ExecuteNanoBananaProGeneration`
  (the path for every Kie image model) strips `kie--` and sends `model`, `prompt`, `aspect_ratio` (= AspectRatio,
  default `3:4`), `resolution` (= Resolution, default `1K`) and `image_input` (= reference URLs; the 14 cap is not
  enforced in code). Results are read from `resultJson.resultUrls`, as for nano-banana-2.1.
- Since 2026-12-09, for `nano-banana-3*` the service no longer sends `output_format` (the schema has no such field)
  and does send `background` when `ExpressRequest.Background` is `auto`/`transparent`/`opaque`.
- No mask editing or web search on Kie - for a mask edit use `poyo--nano-banana-3` or `evolink--gemini-nano-banana-3`.
- Polling budget in `KieService` is 15 x 20 s = 5 min - enough for 8K.
- Cheapest of the three at 4K/8K: Kie $0.045 / $0.09, PoYo $0.05 / $0.15, Evolink $0.103 / $0.307; same $0.02 at 1K as PoYo.
