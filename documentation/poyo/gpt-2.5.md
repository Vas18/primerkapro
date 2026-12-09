# GPT Image 2.5 (Poyo) - Sunburst and Flare

Source pages (fetched 2026-09-12, the file was empty before):
- https://docs.poyo.ai/api-manual/image-series/gpt-image-2-5-sunburst.md
- https://docs.poyo.ai/api-manual/image-series/gpt-image-2-5-flare.md

Endpoint: `POST https://api.poyo.ai/api/generate/submit` (same as gpt-image-2, same task_id / callback / status flow).

## Models

- `gpt-image-2.5-sunburst`
- `gpt-image-2.5-flare`

Single model each for text-to-image AND editing - there is no separate `-edit` model.
Pass `image_urls` to edit, omit it for text-to-image. Each request produces one output image.

## input properties

| Property        | Type     | Default | Values / notes |
|-----------------|----------|---------|----------------|
| `prompt`        | string   | required| max 32,000 chars (gpt-image-2: 20,000) |
| `image_urls`    | string[] | -       | optional reference images, max 16, http(s) URLs |
| `mask_url`      | string   | -       | NEW. optional inpainting mask, requires non-empty `image_urls` |
| `size`          | string   | `1:1`   | `auto`, `1:1`, `2:3`, `3:2`, `4:3`, `3:4`, `4:5`, `5:4`, `16:9`, `9:16`, `21:9`, or `WIDTHxHEIGHT` |
| `resolution`    | string   | `1K`    | `1K`, `2K`, `4K` |
| `quality`       | string   | `low`   | `low`, `medium`, `high`, `xhigh`, `max` (gpt-image-2: low/medium/high only) |
| `background`    | string   | `auto`  | NEW. `auto`, `transparent`, `opaque` |
| `output_format` | string   | `png`   | NEW. `png`, `jpeg`, `webp` |

Custom size rules are the same as gpt-image-2: both dimensions divisible by 16, longest edge <= 3840,
aspect ratio <= 3:1, total pixels 655,360 - 8,294,400, requires resolution 2K or 4K.

## Examples

Transparent background:
```json
{
  "model": "gpt-image-2.5-sunburst",
  "input": {
    "prompt": "A clean cutout of a small silver robot",
    "background": "transparent",
    "output_format": "webp",
    "size": "1:1",
    "resolution": "4K",
    "quality": "xhigh"
  }
}
```

Mask edit:
```json
{
  "model": "gpt-image-2.5-sunburst",
  "input": {
    "prompt": "Replace only the masked area with a small vase of flowers",
    "image_urls": ["https://example.com/room.png"],
    "mask_url": "https://example.com/mask.png",
    "size": "auto"
  }
}
```

## Differences vs gpt-image-2

- One model per variant instead of `gpt-image-2` + `gpt-image-2-edit`.
- `quality` gains `xhigh` and `max`.
- New: `background` (transparent), `output_format`, `mask_url`.
- `size` default is `1:1` (gpt-image-2 default was `auto`).
- Prompt limit 32k vs 20k.
- Credits multipliers for quality / resolution are not documented on the 2.5 pages.
