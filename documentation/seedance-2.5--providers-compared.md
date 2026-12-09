# Seedance 2.5 and Seedance 2.5 Flash - Poyo vs Evolink vs Kie

Checked 2026-12-04. ByteDance's video model: 4-30 s, from text, a first frame (with an optional last frame), or
image / video / audio references. Flash is the cheaper tier and stops at 720p.

Per-provider docs: `kie/seedance-2.5.md`, `kie/seedance-2.5-flash.md`, `poyo/seedance-2.5.md`,
`poyo/seedance-2.5-flash.md`, `evolink/seedance-2.5.md`, `evolink/seedance-2.5-flash.md`.

**What we use it for:** the «Подбор одежды», `/vidy-borody/`, makeup and Груша hero reels ran on Seedance 2.5 via
Kie (first + last frame, 4 s, 1080p, no audio, 632 credits = $3.16 a clip). The newer `/tip-figury/` reels moved to
Wan 3.0 on Kie (128 credits = $0.64 a clip).

## Seedance 2.5, per second, no video input (text, frames, image references)

| | Poyo | Evolink | Kie |
|---|---|---|---|
| 480p | $0.140 | **$0.138** | $0.140 |
| 720p | $0.315 | **$0.296** | $0.315 |
| **1080p** | **$0.570** | $0.739 | $0.790 |
| 4K | $1.25 | **$1.182** | $1.255 |
| **4 s hero clip at 1080p** | **$2.28** | $2.96 | $3.16 (what we paid) |

With a video input (reference video, edit, extend) the input seconds are billed too, at a lower rate:
1080p Poyo $0.343, Evolink $0.450, Kie $0.475 per billed second.

## Seedance 2.5 Flash, per second, no video input

| | Poyo | Evolink | Kie |
|---|---|---|---|
| 480p | $0.092 | **$0.091** | $0.0925 |
| 720p | $0.205 | **$0.195** | $0.205 |
| 1080p | none | none | none |

With video input, 720p: Poyo $0.128, Evolink $0.119, Kie $0.1275.

## Which to use

- **1080p Seedance 2.5 (our hero clips): Poyo**, 28% cheaper than Kie, where we have been paying. 
- **720p and below, 4K, and Flash: Evolink**, by 1-6%. Poyo and Kie charge the same there.
- Top-up bonuses: Poyo "extra 10% off on large top-ups", Kie "+10% bonus" on high-tier top-ups, Evolink none shown.
- Kie marks its Seedance prices "beta, may be adjusted".

Against the other video models (4 s at 1080p): MAGI-2 $0.32 (Poyo / Evolink), Wan 3.0 $0.64 (Kie), Seedance 2.5 on
Poyo $2.28. Flash at 720p is $0.82 for 4 s, still above Wan 3.0 at 1080p.

## Field names for a first + last frame clip

| | Poyo | Evolink | Kie |
|---|---|---|---|
| Model | `seedance-2.5` / `seedance-2.5-flash` | `seedance-2.5-image-to-video` / `seedance-2.5-flash-image-to-video` | `bytedance/seedance-2-5` / `bytedance/seedance-2-5-flash` |
| Frames | `image_urls: [first, last]` | `image_urls: [first, last]` | `first_frame_url`, `last_frame_url` |
| Resolution | `resolution` (required on 2.5) | `quality` | `resolution` |
| Ratio from the frame | `aspect_ratio: "auto"` | `aspect_ratio: "adaptive"` (default) | `aspect_ratio: "adaptive"` |
| Sound off | `generate_audio: false` | `generate_audio: false` | `generate_audio: false` (default is true) |
| Body | inside `input` | top level | inside `input` |
| Draft (480p preview, then 1080p/4K final) | no | 2.5 only: `draft: true` + `seedance-2.5-draft-to-video` | 2.5 only: `draft` + `seedance-2-5-draft` |

Our script `_scripts/generate_makeup_video.js` speaks Kie only; switching a reel to Poyo needs the Poyo field names
above.
