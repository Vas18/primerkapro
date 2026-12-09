# ViDu Q4 on Kie - Reference To Video

Our notes, not Kie's text: the saved copy of this page was Kie's 404. Field names are from https://kie.ai/vidu-q4?model=vidu-q4%2Freference-to-video. The model id, `reference_image_urls`, `resolution`, `aspect_ratio`, `duration` and `audio` were confirmed by a real call on 2026-11-02. Kie's page shows no request example.

- **Model**: `vidu-q4/reference-to-video`, through the usual `POST https://api.kie.ai/api/v1/jobs/createTask` and `GET /api/v1/jobs/recordInfo`.
- **input**:
  - `prompt` (required, text)
  - `reference_image_urls` (required, 1-15 images, JPEG, PNG or WEBP, max 50MB each)
  - `reference_audio_urls` (optional, up to 3 MPEG files of 3-12 s, not tried)
  - `duration` (integer, 3-16 s)
  - `resolution` (`540p`, `720p`, `1080p`, `2k`, `4k`)
  - `aspect_ratio` (`16:9`, `9:16`, `1:1`, `4:3`, `3:4`; no 3:2 and no auto)
  - `audio` (`false` gives a clip with no sound track)
- **Pointing at an image in the prompt**: Kie's page gives no syntax. We wrote "reference image 1" and "reference image 2", the wording a ComfyUI node pack for Kie uses, in `reference_image_urls` order.
- **Price on the page**, credits per second: 540p 7.2, 720p 15.2, 1080p 19.2, 2K 30.4, 4K 62.4. A 4 s 1080p clip cost exactly 76.8.
- **No first or last frame**: this mode has no such fields, and Kie describes the images as guiding appearance. The page's other mode, image-to-video, takes one `image_url` only. Neither pins an ending.
- **Test result**: 1920x1080, 24 fps, 197 s to generate. The clip's end frame did not land on the reference, so a chained reel would jump at every join. For chained clips use `kling-4.0/keyframe-to-video`, see `kling-4.0.md`.
- **In this repo**: `_scripts/generate_makeup_video.js --model vidu-q4/reference-to-video`. It sends the two frames as references, in order, at 16:9, without sound. Frames need widening first: `_temp/tip-figury-shapes/vidu-refs.mjs`.
