# Wan 3.0 Video on Kie

Our notes. `wan/3-0-video.md` is a saved copy of Kie's site HTML listing its Wan models, so the fields below are from https://docs.kie.ai/market/wan/3-0-video and the price from https://kie.ai/wan3.0-video. The first-and-last-frame request was confirmed by a real call on 2026-11-02.

- **Model**: `wan/3-0-video`, through the usual `POST https://api.kie.ai/api/v1/jobs/createTask` and `GET /api/v1/jobs/recordInfo`.
- **input**:
  - `prompt` (max 20,000 characters)
  - `first_frame_url`, `last_frame_url` (`last_frame_url` works with `first_frame_url`; neither combines with any `reference_*_urls`; each side 240-8000 px, max 20MB, no transparent PNG)
  - `reference_image_urls` (up to 10), `reference_video_urls` (up to 5), `reference_audio_urls` (up to 5), `reference_file_urls` (1), `reference_link_urls` (1)
  - `resolution` (`480P`, `720P`, `1080P`; a capital P; default `1080P`)
  - `aspect_ratio` (`adaptive`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16`; default `adaptive`, which takes 3:2 frames as they are)
  - `duration` (a number, 2-30, default 5; `-1` lets the model choose)
  - `audio` (default `true`; `false` gives no sound track)
  - `seed` (integer, 0-2147483647), `nsfw_checker` (default `false`)
- **Price on the page**, credits per second: 480P 8, 720P 16, 1080P 32. Billing is on input video plus output video seconds. A 4 s 1080P clip cost exactly 128.
- **Test result**, clip 4->5 of `/tip-figury/yabloko/`: 3:2 frames (1264x843) came back 1762x1174, 30 fps, exactly 4.00 s, 12.3 MB, silent, 100 s to generate. Both frames landed. The backdrop drifted darker, from 231 to 218 against 233 in the frames, so chained clips would jump in brightness at the joins unless corrected afterwards.
- **Second test**, clip 5->1: start 1.8, end 1.8, and the backdrop held at 230-232. The prompt had one added sentence: «The background stays exactly the same colour and brightness and the light never changes, from the first frame to the last.» Keep it in every Wan prompt.
- **Chosen by the owner** for the shape reels on 2026-11-02, for its quality and price.
- **In this repo**: `_scripts/generate_makeup_video.js --model wan/3-0-video`. Check a clip with `_temp/tip-figury-shapes/clip-report.mjs <clip> <from.png> <to.png> <name>`: join scores, backdrop over time, timeline strip and ending side by side.
