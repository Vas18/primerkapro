# MAGI-2 (Kie) - on the API, not yet on the site or in the docs

Our notes, 2026-12-04. Kie has no page and no documentation for this model yet, so there is no provider page to
save here. Everything below is what we checked ourselves. Nothing has been generated with it.

Model by Sand AI, released 2026-11-24. Compared across providers in `../magi-2--providers-compared.md`.

## What is checked

The API knows three model ids. Checked with `createTask` calls that carried an empty `input`, so no task could be
created and nothing was charged:

| Model id | Answer to an empty `input` |
|---|---|
| `magi-2/text-to-video` | `422 prompt is required` |
| `magi-2/image-to-video` | `422 first_frame_url is required` |
| `magi-2/reference-to-video` | `422 prompt is required` |
| `magi-2`, `magi-2/keyframe-to-video`, `magi-2/first-last-frame-to-video`, `magi-2/audio-to-video` | `422 The model name you specified is not supported` |

So the frame mode takes **`first_frame_url`** (as Kling 4.0 keyframe and Gemini Omni do on Kie), not `image_urls`
as on Poyo and Evolink.

The call itself is the standard Kie one (see `kling-4.0.md` in this folder):
`POST https://api.kie.ai/api/v1/jobs/createTask` with `{ "model": "...", "input": { ... }, "callBackUrl": "..." }`,
then `GET https://api.kie.ai/api/v1/jobs/recordInfo?taskId=...`; the file is in `data.resultJson` -> `resultUrls[0]`.

## Fields of `magi-2/image-to-video` (checked 2026-12-06)

Found with `createTask` calls that carried one invalid value each, so none could start a task (balance unchanged):

| Field | What Kie said |
|---|---|
| `first_frame_url` | required; a string that is not a URL counts as missing |
| `last_frame_url` | accepted: "must be an http/https image URL" |
| `duration` | "must be a whole number from 4 to 30 seconds" |
| `resolution` | `1080p` passes; `720p`, `768p`, `540p`, `480p`, `1080P`, `2k` are "not within the range of allowed options" |
| `generate_audio` | "it must be a boolean" |
| `aspect_ratio` | "is not supported by MAGI-2 Image to Video" - the clip takes the frame's shape |

Unknown fields are refused by name, so a wrong guess does not start a task.

**The model did not run.** Four real requests on 2026-12-05/06 (first + last frame, 4 s, 1080p, no audio) were
each answered `code 500: The model is currently unavailable, please try again later`; the balance did not move.
Script: `_smm/video_projects/project-9-razbor-1-dadalexti/gen-clips.mjs` (prices a clip by the balance before and after).

## What is NOT checked

- Reference arrays of the `reference-to-video` mode.
- **Price.** A web search snippet gave 17.6 credits ($0.088) per second of 1080p video, audio included. The page it
  pointed to (`kie.ai/magi-2`) returns 404, the model is missing from Kie's model sitemap (updated 2026-12-03) and
  from `docs.kie.ai/llms.txt`. Treat the number as unconfirmed. If it is right, Kie is 10% dearer than Poyo and
  Evolink ($0.080 per second).

## Where to look when Kie publishes it

- https://kie.ai/magi-2 (model page with the price)
- https://docs.kie.ai/llms.txt - search for "magi"; real API pages live at `docs.kie.ai/market/<brand>/<model>.md`
