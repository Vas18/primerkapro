# HappyWan and HappyWan Prime - Poyo vs Evolink vs Kie

Checked 2026-12-08. HappyWan (HappyWan 1.0, also "Happy Wan") is Alibaba's video model: 2-45 s clips at 480p, 720p or
1080p, 24 fps, with sound made together with the picture. One model covers text, first / last frame, references
(images, videos, audio), editing a clip and extending it. Prime is the same model and fields, rendered faster, at a
higher price.

**We have not generated anything with it yet.** Prices and fields are from the providers' pages.

Per-provider docs: `poyo/happywan.md`, `evolink/happywan.md`, `kie/happywan.md`.

## Price per second of output video

| Standard | Poyo | Evolink | Kie |
|---|---|---|---|
| 480p | **$0.040** | $0.0475 | $0.050 |
| 720p | **$0.080** | $0.095 | $0.100 |
| 1080p | **$0.160** | $0.190 | $0.200 |
| 4 s clip, 1080p | **$0.64** | $0.76 | $0.80 |
| 5 s clip, 720p | **$0.40** | $0.475 | $0.50 |

| Prime | Poyo | Evolink | Kie |
|---|---|---|---|
| 480p | **$0.061** | $0.068 | $0.068 |
| 720p | **$0.126** | $0.141 | $0.140 |
| 1080p | **$0.252** | $0.281 | $0.280 |
| 4 s clip, 1080p | **$1.01** | $1.12 | $1.12 |

Alibaba's list price is $0.05 / $0.10 / $0.20 (Standard). Poyo is 20% under it on Standard and 10% under on Prime;
Evolink 5% under on Standard and at list on Prime; Kie at list on both.

## What else is billed

| | Poyo | Evolink | Kie |
|---|---|---|---|
| Frames, image and audio references | free | free | free |
| Reference / edit input video, Standard | billed at the output rate | billed at the output rate | billed at the output rate |
| Reference / edit input video, Prime | 60% of output | 60% of output | 60% of output |
| Extend: the source clip | billed as input (per the page) | free, only new seconds | billed as input |
| `duration: -1` | edit only | reserves 45 s, refunds the rest | **the default** - the model picks the length and it is billed |
| Failed task | refunded | refunded | not charged |
| Top-up bonus | "extra 10% off on large top-ups" (size not stated) | none shown | ~10% bonus on high-tier top-ups (Standard 1080p ~ $0.18, still above Poyo list) |
| Credit value | $0.005 | ~$0.0147 | $0.005 |

## Which to use

**Poyo, for every tier and resolution** - the cheapest row everywhere, 16-20% under Kie on Standard. Kie is the most
expensive even after its top-up bonus. Evolink sits between.

## Against the video models we already use (per second at 1080p)

| Model | Per second | 4 s clip | Note |
|---|---|---|---|
| Grok Imagine 1.5 preview (Kie) | $0.023 | $0.09 | 720p only with first + last frame |
| MAGI-2 (Poyo; lowered 2026-12-08, Evolink still $0.080) | $0.070 | $0.28 | the try-on walk-off videos |
| **HappyWan Standard (Poyo), 720p** | **$0.080** | **$0.32** | |
| Wan 3.0 (Kie), the `/tip-figury/` reels | $0.160 | $0.64 | |
| **HappyWan Standard (Poyo), 1080p** | **$0.160** | **$0.64** | same as Wan 3.0 |
| Kling 4.0 keyframe (Kie) | $0.213 | $0.85 | |
| **HappyWan Prime (Poyo), 1080p** | **$0.252** | **$1.01** | |
| Seedance 2.5 (Poyo), 1080p | $0.570 | $2.28 | |

At 1080p HappyWan Standard costs what Wan 3.0 costs on Kie, and twice MAGI-2. Its draws for us: clips up to 45 s,
`return_last_frame` (Poyo, Kie) to chain the next clip from the exact last frame, last-frame-only mode, and 3:4.
None of that is tested.

## Field names for a first + last frame clip

| | Poyo | Evolink | Kie |
|---|---|---|---|
| Model | `happywan` / `happywan-prime` | `happywan-1.0-image-to-video` / `happywan-1.0-prime-image-to-video` | `happywan/video` / `happywan/video-prime` |
| Body | inside `input` | top level | inside `input` |
| Frames | `image_urls: [first, last]` (or `last_frame_url`) | `image_start`, `image_end` (or `image_urls`) | `first_frame_url`, `last_frame_url` |
| Resolution | `resolution: "1080p"` (default 1080p) | `quality: "1080p"` (**default 720p**) | `resolution: "1080P"` (capital P) |
| Ratio from the frame | `aspect_ratio: "adaptive"` | `aspect_ratio: "adaptive"` | `aspect_ratio: "adaptive"` |
| Length | `duration` 2-45, default 5 | `duration` 2-45, default 5 | `duration` 2-45, **default -1** - always send it |
| Sound off | `generate_audio: false` | `generate_audio: false` | **`audio: false`** |
| Last frame back | `return_last_frame: true` | no | `return_last_frame: true` -> `lastFrameUrl` |
| Result | `GET /api/generate/status/{task_id}` -> `data.files` | `GET /v1/tasks/{task_id}` -> `results[0]`, 7 days | `GET /api/v1/jobs/recordInfo?taskId=` -> `resultJson.resultUrls[0]` |

## First test, when we get to it

One first + last frame clip, 4 s, 1080p, `generate_audio: false`, `return_last_frame: true`, Standard on Poyo: $0.64.
Check it against the same Wan 3.0 clip with `_temp/tip-figury-shapes/clip-report.mjs` (joins, backdrop, frame size).
