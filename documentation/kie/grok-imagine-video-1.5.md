# Grok Imagine Video 1.5 (preview) on Kie

Our notes. The saved copy of this file was Kie's 404: it had been fetched from `kie.ai/grok-imagine/1-5-preview.md`, but the docs live at https://docs.kie.ai/market/grok-imagine/1-5-preview.md. The list of every Kie doc is at https://docs.kie.ai/llms.txt. The first-and-last-frame request was confirmed by a real call on 2026-11-02.

- **Model**: `grok-imagine-video-1-5-preview`, through the usual `POST https://api.kie.ai/api/v1/jobs/createTask` and `GET /api/v1/jobs/recordInfo`. createTask answers HTTP 200 even when it fails, so check `code`.
- **input**:
  - `prompt` (max 4,096 characters; `@imageN` points at `image_urls`)
  - `image_urls` (REQUIRED, max 1 image)
  - `first_frame_url`, `last_frame_url`; `loop_url` (one image as both ends)
  - `keyframes` (up to 4 of `{url, timestamp_s}`)
  - `aspect_ratio` (`1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3`, `auto`)
  - `resolution` (`480p` default, `720p`, `1080p`)
  - `duration` (integer, 1-15, default 8)
  - `enable_audio` (default true; the docs also say sound cannot be turned off; our test clip came back silent with it set to false)
  - `nsfw_checker`
- **1080p only with one first frame or text alone.** With a first AND a last frame Kie answers 400 «1080p is only supported for text-to-video or a single image used as the first frame», so chained clips are 720p at most.
- **Price**: Kie's page lists 2.4 credits/s at 480p and 4.5 credits/s at 720p. A 4 s 720p clip cost exactly 18 credits.
- **Test result**, Прямоугольник clip 1->2 (`pryamougolnik-video-1/for-video/01-1-to-2-grok15-v1.mp4`): 1168x784, 24 fps, 4.04 s, silent, 72 s to generate. Start join 0.9 (the best of any model), end join 3.7, backdrop flat at 231. The outfit change came at 3.29 s. The snap came out as two raised fingers, a V sign.
- **In this repo**: `_scripts/generate_makeup_video.js --model grok-imagine-video-1-5-preview` (720p forced, frame 1 also sent as the required `image_urls`).
