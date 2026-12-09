# Gemini Omni 1.1 Flash on Kie

Our notes. `google--gemini-omni-flash-1-1.md` beside this file is a saved copy of Kie's site HTML, and a search of it found none of the frame fields. The fields below are from https://docs.kie.ai/market/google/gemini-omni-flash-1-1, the price from https://kie.ai/gemini-omni-1-1-flash. The first-and-last-frame request was confirmed by a real call on 2026-11-02.

- **Model**: `google/gemini-omni-flash-1-1`, through the usual `POST https://api.kie.ai/api/v1/jobs/createTask` and `GET /api/v1/jobs/recordInfo`.
- **input**:
  - `prompt` (required, max 20,000 characters)
  - `duration` (required, a STRING: `"4"`, `"6"`, `"8"` or `"10"`; ignored when a video input is used)
  - `first_frame_url`: cannot be combined with `image_urls`, `audio_ids`, `video_list` or `character_ids`
  - `last_frame_url`: only together with `first_frame_url`
  - `image_urls` (up to 7, max 20MB each), `video_list` (1 item: `url`, `start`, `ends`), `audio_ids` (up to 3), `character_ids` (up to 3). The total of images, videos at 2 each and character IDs is at most 7.
  - `aspect_ratio` (`16:9`, `9:16`; no 3:2 and no auto)
  - `resolution` (`360p`, `720p` default, `1080p`, `4k`)
  - `seed` (integer, 0-2147483647)
- **Price on the page, no video input, 360p-1080p**: 4 s 63 credits, 6 s 84, 8 s 105, 10 s 126. 4K: 147, 168, 189, 210. With video input: 168, or 252 at 4K. A 4 s 1080p clip cost exactly 63.
- **Test result**, clip 3->4 of `/tip-figury/yabloko/`: 1920x1080, 24 fps, 124 s to generate. A "4 s" clip came back 3.92 s, with a mostly silent AAC track, and the API lists no field to turn it off. The first frame landed close. The last frame set the outfit but not the pose, because the outfit change came at 3.54 s and left no time to reach it. For chained clips `kling-4.0/keyframe-to-video` landed on both frames, see `kling-4.0.md`.
- **In this repo**: `_scripts/generate_makeup_video.js --model google/gemini-omni-flash-1-1`. Frames need widening to 16:9 first: `_temp/tip-figury-shapes/vidu-refs.mjs`.
