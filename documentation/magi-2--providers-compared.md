# MAGI-2 - Poyo vs Evolink vs Kie

Checked 2026-12-04; Poyo's price re-read 2026-12-08 after it was lowered (Evolink and Kie NOT re-checked). MAGI-2 is Sand AI's video model (released 2026-11-24): 4-30 second clips at 1080p, 25 fps,
with dialogue, sound effects and ambience generated together with the picture. It takes a text prompt, a first frame
(with an optional last frame), or references (up to 10 images, 5 videos, 5 audio clips).

In use on Poyo since 2026-12-07 (try-on clips, reference and frame modes). Prices and fields are from the providers' pages; Poyo's price is also measured.

Per-provider docs: `poyo/magi-2.md`, `evolink/magi-2.md`, `kie/magi-2.md`.

## Price

| | Poyo | Evolink | Kie |
|---|---|---|---|
| Per second, 1080p | **$0.070** (14 credits; was $0.080 until 2026-12-08) | $0.080 (5.44 credits) | $0.088 (17.6 credits) - unconfirmed |
| 4 s clip | **$0.28** | $0.32 | $0.35 |
| 10 s clip | **$0.70** | $0.80 | $0.88 |
| 30 s clip | **$2.10** | $2.40 | $2.64 |
| Audio | included | included | included, per the same unconfirmed source |
| Billed on | seconds of the final output | seconds requested | not known |
| Failed task | not stated on the page | not charged | not known |
| Discount | "extra 10% off on large top-ups" -> $0.063 per second; the top-up size is not stated | none shown | none shown |
| Credit value | $0.005 | ~$0.0147 | ~$0.005 |

**Poyo is the cheapest since 2026-12-08** ($0.070 against Evolink's $0.080, as last read on 2026-12-04). Kie's price is
from a search snippet whose page does not open, so it is not a number to plan on.

## API differences that matter when wiring it

| | Poyo | Evolink | Kie |
|---|---|---|---|
| Endpoint | `POST api.poyo.ai/api/generate/submit` | `POST api.evolink.ai/v1/videos/generations` | `POST api.kie.ai/api/v1/jobs/createTask` |
| Model id | `magi-2` for every mode | `magi-2-text-to-video`, `magi-2-image-to-video`, `magi-2-reference-to-video` | `magi-2/text-to-video`, `magi-2/image-to-video`, `magi-2/reference-to-video` |
| Body | fields inside `input` | fields at the top level | fields inside `input` |
| First / last frame | `image_urls` (1 or 2) | `image_urls` (1 or 2) | `first_frame_url` (+ unknown) |
| References | `reference_image_urls`, `reference_video_urls`, `reference_audio_urls` | `image_urls`, `video_urls`, `audio_urls` | unknown |
| Resolution field | `resolution: "1080p"` | `quality: "1080p"` | unknown |
| Silent video | `generate_audio: false` | `generate_audio: false` | unknown |
| `seed` | yes | no | unknown |
| 21:9 with a first frame | follows the frame | no (`auto`, 16:9, 9:16, 1:1, 4:3, 3:4) | unknown |
| Result | `GET /api/generate/status/{task_id}` -> `data.files[0].file_url` | `GET /v1/tasks/{task_id}` -> `results[0]`, link lives 7 days | `GET /api/v1/jobs/recordInfo?taskId=` -> `resultJson.resultUrls[0]` |
| Documentation | full | full | none yet |

## Against the video models we already use (Kie, our own 4-second 1080p clips, 2026-11-02)

Kie credits turned into dollars at $0.005 per credit.

| Model | 4 s clip | Per second | Note |
|---|---|---|---|
| Grok Imagine 1.5 preview | 18 credits, $0.09 | $0.023 | 720p only with first + last frame |
| Gemini Omni Flash 1.1 | 63 credits, $0.32 | $0.079 | missed the end pose |
| **MAGI-2 (Poyo)** | **56 credits, $0.28** | **$0.070** | in use for the try-on clips since 2026-12-07; Evolink $0.080 |
| ViDu Q4 | 77 credits, $0.38 | $0.096 | no end frame |
| Wan 3.0 (the one in use for reels) | 128 credits, $0.64 | $0.160 | |
| HappyWan Standard, 1080p (Poyo, added 2026-12-08) | $0.64 | $0.160 | not tested; 720p is $0.080/s; see `happywan--providers-compared.md` |
| Kling 4.0 keyframe | 170 credits, $0.85 | $0.213 | |

MAGI-2 costs half of Wan 3.0 per second. Whether it can replace Wan in the chained reels is open: those need the
last frame to land exactly, a flat backdrop and 3:2 frames, and none of that is known for MAGI-2 until a test clip.
Its listed ratios do not include 3:2; Poyo says the video follows the first frame, Evolink says a frame of another
ratio is centre-cropped.

## First test, when we get to it

One first + last frame clip, 4 seconds, `generate_audio: false`, on Poyo or Evolink: $0.32. Check it with the same
scripts as the Wan clips (`_temp/tip-figury-shapes/clip-report.mjs`): start and end joins, backdrop level, frame size.
