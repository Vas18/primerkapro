# HappyWan and HappyWan Prime (Poyo) - Alibaba video, 2-45 s, 480p-1080p, with sound

Our notes first, the provider's page below (saved 2026-12-08, not yet tested by us).

Sources:
- https://docs.poyo.ai/api-manual/video-series/happywan.md (API)
- https://poyo.ai/models/happywan (price)
- https://docs.poyo.ai/api-manual/task-management/status.md (result)

Compared across providers in `../happywan--providers-compared.md`.

## Price (2026-12-08), 1 credit = $0.005

| Per second | 480p | 720p | 1080p |
|---|---|---|---|
| Standard `happywan`, output | 8 cr = $0.040 | 16 cr = $0.080 | 32 cr = $0.160 |
| Standard, input video | same as output | same | same |
| Prime `happywan-prime`, output | 12.24 cr = $0.0612 | 25.2 cr = $0.126 | 50.4 cr = $0.252 |
| Prime, input video (40% less) | 7.344 cr = $0.0367 | 15.12 cr = $0.0756 | 30.24 cr = $0.1512 |

- Standard is listed as "save 20%" against $0.05 / $0.10 / $0.20; Prime as "save 10%" against $0.068 / $0.14 / $0.28.
- Text, images and audio references add nothing. Only reference or source VIDEO seconds are billed on top.
- An edit (`duration: -1`) is billed twice for the source length: once as input, once as output.
- "Charges are based on the final output." "Failed tasks are refunded automatically."
- Prime is the same model and fields, only faster.
- Examples: 4 s 1080p Standard = 128 cr ($0.64); 5 s 1080p = 160 cr ($0.80) Standard, 252 cr ($1.26) Prime.

## Call

`POST https://api.poyo.ai/api/generate/submit`, `Authorization: Bearer <key>`, body `{ "model": "happywan" | "happywan-prime", "input": { ... }, "callback_url": "..." }`.

| `input` field | Notes |
|---|---|
| `prompt` | up to 25,000 chars; required for text, edit and extend |
| `image_urls` | 1 = first frame, 2 = first + last frame |
| `last_frame_url` | last frame alone, or with one first frame in `image_urls` |
| `reference_image_urls` / `_video_urls` / `_audio_urls` | up to 50 / 10 / 10; named `Image1`, `Video1`, `Audio1` in the prompt |
| `reference_task_type` | `auto` (text, frames), `reference`, `edit`, `extend` |
| `resolution` | `480p`, `720p`, `1080p` (default) - lowercase |
| `aspect_ratio` | `adaptive` (default, follows the frame), `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| `duration` | 2-45, default 5; `-1` for edit |
| `generate_audio` | default `true`; `false` = silent |
| `return_last_frame` | `true` adds the last frame as a JPEG to `files` - handy for chained clips |
| `output_format` | `mp4` (default) or `mov` |

Frames (`image_urls` / `last_frame_url`) and `reference_*` never go in the same task. Output: 24 fps.

## Result

`GET https://api.poyo.ai/api/generate/status/{task_id}` (or `callback_url`). Status `not_started` -> `running` ->
`finished` | `failed`; the file is in `data.files[]`, the charge in `data.credits_amount`. Some validation errors
come back as HTTP 200 with `code: 400` in the body.

---

> ## Documentation Index
> Fetch the complete documentation index at: https://docs.poyo.ai/llms.txt
> Use this file to discover all available pages before exploring further.

# HappyWan

> The HappyWan API generates 2–45 second videos at 480p, 720p, or 1080p from text, start and end frames, or multimodal image, video, and audio references, and edits or extends source videos with synchronized audio.

> [!TIP]
>
> 1. After submission, a `task_id` will be returned. If you provided a `callback_url`, when the task status becomes `finished` or `failed`, a POST request will be sent to the `callback_url`.
> 2. Regardless of whether `callback_url` is provided, you can retrieve the response result through the unified [Query Task Status](https://docs.poyo.ai/api-manual/task-management/status.md) endpoint.

HappyWan is Alibaba's unified video generation and editing model. It creates single-pass videos up to 45 seconds long at 480p, 720p, or 1080p and 24 fps, with a synchronized audio track. It fits commercials, episodic shorts, product showcases, multi-reference scenes, and targeted video editing or extension workflows.

## Models

* **happywan** — Standard tier for text-to-video, frame-guided generation, multimodal reference-to-video, video editing, and video extension
* **happywan-prime** — Faster-turnaround tier supporting the full HappyWan feature set across all generation, reference, editing, and extension workflows

## Features

* Single-pass video output from 2 to 45 seconds at 480p, 720p, or 1080p
* Synchronized audio track, on by default through `generate_audio`
* Opening frame, closing frame, and opening-plus-closing frame guidance
* Up to 70 reference inputs in one task: up to 50 images, 10 videos, and 10 audio clips
* Video editing (`reference_task_type: edit`) and video extension (`reference_task_type: extend`) under the same model ID
* Seven aspect ratio choices: `adaptive`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, and `9:16`
* Optional final-frame JPEG export (`return_last_frame`) and selectable MP4 or MOV output containers
* Detailed scripts and shot descriptions up to 25,000 characters

## Input modes

* **Text to video**: provide `prompt` with the scene, motion, camera direction, dialogue, and sound.
* **Frame-guided video**: provide one opening image in `image_urls`, two opening-and-closing images in `image_urls`, a standalone closing image in `last_frame_url`, or one opening image in `image_urls` paired with `last_frame_url`. Set `reference_task_type` to `auto` or omit it.
* **Reference to video**: combine any of `reference_image_urls`, `reference_video_urls`, and `reference_audio_urls`, and set `reference_task_type` to `reference` (default when reference assets are supplied) or `auto`. Refer to each asset by per-type order in `prompt` (`Image1`, `Image2`, `Video1`, `Audio1`).
* **Video editing**: supply one or more source clips in `reference_video_urls` (optionally alongside `reference_image_urls` or `reference_audio_urls`), describe the change in `prompt`, set `reference_task_type` to `edit`, keep `aspect_ratio` as `adaptive`, and set `duration` to `-1` (or omit it).
* **Video extension**: supply source clips in `reference_video_urls` as the only media input, describe in `prompt` whether to add footage before the clip, after it, or at both ends, set `reference_task_type` to `extend`, keep `aspect_ratio` as `adaptive`, and set `duration` between `2` and `45`.

## Optional parameters

* `prompt` (string): Scene, subject, action, camera, audio, or edit instruction, up to 25,000 characters. Required for text-to-video, video editing, and video extension; each request requires `prompt` or at least one media input.
* `image_urls` (string\[]): One or two publicly accessible HTTP or HTTPS image URLs for the opening frame and optional closing frame. Supports JPEG, JPG, PNG, BMP, WEBP, HEIC, HEIF, TIFF, and GIF (first frame used for GIF), 240–8000 px per side, aspect ratio up to 8:1, up to 30 MB each.
* `last_frame_url` (string): Single publicly accessible HTTP or HTTPS image URL for the closing frame, usable standalone or alongside one opening frame in `image_urls`. Same format and size limits as `image_urls`.
* `reference_image_urls` (string\[]): Up to 50 publicly accessible HTTP or HTTPS reference image URLs. Same format and size limits as `image_urls`.
* `reference_video_urls` (string\[]): Up to 10 publicly accessible HTTP or HTTPS MP4 or MOV URLs (H.264/H.265 video; AAC/MP3 audio for MP4, AAC/MP3/PCM audio for MOV), 24–60 fps (including VFR), 240–4096 px per side, aspect ratio up to 8:1, up to 200 MB each, 2–45 seconds per clip and up to 45 seconds total. Required for `edit` and `extend`.
* `reference_audio_urls` (string\[]): Up to 10 publicly accessible HTTP or HTTPS WAV or MP3 URLs, up to 15 MB each, 2–45 seconds per clip and up to 45 seconds total.
* `reference_task_type` (string): Workflow selector: `auto`, `reference`, `edit`, or `extend`. Text-to-video and frame-guided tasks use `auto`; reference tasks default to `reference`.
* `resolution` (string): `480p`, `720p`, or `1080p` (default).
* `aspect_ratio` (string): `adaptive` (default), `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, or `9:16`. Video editing and extension tasks use `adaptive`.
* `duration` (integer): `2` to `45` whole seconds (default `5`) for text-to-video, frame-guided generation, reference-to-video, and video extension; `-1` for video editing so output length follows the source video.
* `generate_audio` (boolean): `true` (default) generates synchronized audio; `false` returns a video-only file.
* `return_last_frame` (boolean): `true` returns the closing frame of the generated video as a JPEG image in `files`; `false` (default) returns the video file.
* `output_format` (string): Output container format: `mp4` (default) or `mov`.

## Resolution

HappyWan supports three output tiers (`480p`, `720p`, and `1080p`) across six explicit aspect ratios (`16:9`, `4:3`, `1:1`, `3:4`, `9:16`, and `21:9`) plus `adaptive` matching to input media.

## Output

A finished task returns one 24 fps video file in `mp4` or `mov` format with synchronized audio when `generate_audio` is `true`. When `return_last_frame` is `true`, `files` includes an additional JPEG image labeled `last_frame` matching the generated video dimensions.

## Examples

* **Text to video**: send `model: "happywan"` or `"happywan-prime"` with `prompt`, `resolution`, `aspect_ratio`, and `duration` (2–45 seconds).
* **First and last frames**: pass one or two URLs in `image_urls`, or pass `last_frame_url` on its own to generate motion leading into a fixed final frame.
* **Multimodal reference**: combine `reference_image_urls`, `reference_video_urls`, and `reference_audio_urls` with `reference_task_type: "reference"` and reference each asset as `Image1`, `Video1`, or `Audio1` in `prompt`.
* **Video editing**: pass a source clip in `reference_video_urls`, set `reference_task_type: "edit"`, `aspect_ratio: "adaptive"`, and `duration: -1`, and describe the edit in `prompt`.
* **Video extension**: pass a source clip in `reference_video_urls`, set `reference_task_type: "extend"`, `aspect_ratio: "adaptive"`, and `duration` (2–45 seconds), send source videos as the only media input, and describe in `prompt` whether to add footage before the clip, after it, or at both ends.

## Notes

* Each task uses either frame-guided inputs (`image_urls` / `last_frame_url`) or reference inputs (`reference_image_urls` / `reference_video_urls` / `reference_audio_urls`).
* In `edit` mode, the rendered output duration closely tracks the source video length (within roughly 0.2 seconds).
* In `extend` mode, extending in one direction (before or after the clip) outputs the extended clip matching `duration`; extending in both directions outputs the combined clip spanning the source video plus extensions within `duration`.
* Reference labels count independently per media type (`Image1`, `Video1`, `Audio1`) in array order.
* All media URLs must be publicly accessible and directly downloadable.


## OpenAPI

````yaml api-manual/video-series/happywan.json POST /api/generate/submit
openapi: 3.0.0
info:
  title: PoYo AI - HappyWan API
  description: >-
    The HappyWan API generates 2–45 second videos at 480p, 720p, or 1080p from
    text, start and end frames, or multimodal image, video, and audio
    references, and edits or extends source videos with synchronized audio.
  version: 1.0.0
servers:
  - url: https://api.poyo.ai
    description: Production server
security:
  - BearerAuth: []
paths:
  /api/generate/submit:
    post:
      tags:
        - HappyWan
      summary: Submit a HappyWan video task
      description: Generate, edit, or extend video using HappyWan or HappyWan Prime.
      operationId: submitHappyWanTask
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/SubmitRequest'
            examples:
              text-to-video:
                summary: Text to video (Standard)
                value:
                  model: happywan
                  callback_url: https://your-domain.com/callback
                  input:
                    prompt: >-
                      A red fox carrying a golden ginkgo leaf trots across a
                      rain-wet stone footbridge at dawn while mist drifts over
                      the stream. Smooth side-tracking shot with natural rain
                      ambience.
                    resolution: 1080p
                    aspect_ratio: '16:9'
                    duration: 5
                    generate_audio: true
              first-and-last-frames:
                summary: First and last frames to video
                value:
                  model: happywan
                  input:
                    prompt: >-
                      Smooth low water-level camera move from the opening frame
                      to the closing frame as the cobalt-blue wooden toy
                      sailboat drifts under the stone arch.
                    image_urls:
                      - >-
                        https://storage.poyo.ai/models/wan-3-0/examples/inputs/default-image-first-frame-v1.webp
                      - >-
                        https://storage.poyo.ai/models/wan-3-0/examples/inputs/default-image-last-frame-v1.webp
                    resolution: 1080p
                    aspect_ratio: adaptive
                    duration: 5
                    generate_audio: true
              last-frame-only:
                summary: Last frame to video
                value:
                  model: happywan
                  input:
                    prompt: >-
                      Slow dolly-in across a quiet pond as a blue toy sailboat
                      approaches and settles beneath the stone arch.
                    last_frame_url: >-
                      https://storage.poyo.ai/models/wan-3-0/examples/inputs/default-image-last-frame-v1.webp
                    resolution: 720p
                    aspect_ratio: adaptive
                    duration: 5
                    generate_audio: true
              multimodal-reference:
                summary: Multimodal reference to video (Prime)
                value:
                  model: happywan-prime
                  input:
                    prompt: >-
                      The copper mechanical bird from Image1 walks two steps
                      across a sunlit watchmaker bench, tilts its head toward
                      the window, and settles while the acoustic rhythm from
                      Audio1 plays.
                    reference_image_urls:
                      - >-
                        https://storage.poyo.ai/models/wan-3-0/examples/inputs/reference-copper-bird-v1.webp
                    reference_audio_urls:
                      - >-
                        https://storage.poyo.ai/models/magi-2/examples/reference-audio-5bf2add370f4.mp3
                    reference_task_type: reference
                    resolution: 1080p
                    aspect_ratio: '16:9'
                    duration: 8
                    generate_audio: true
                    return_last_frame: true
              video-editing:
                summary: Video editing (Prime)
                value:
                  model: happywan-prime
                  input:
                    prompt: >-
                      Edit Video1 into handmade stop-motion clay animation with
                      sculpted matte textures and warm studio lighting while
                      preserving the red paper boat motion, camera angle, and
                      stream flow.
                    reference_video_urls:
                      - >-
                        https://storage.poyo.ai/models/wan-3-0/examples/edit-source-paper-boat-v1-48948bb58659.mp4
                    reference_task_type: edit
                    resolution: 720p
                    aspect_ratio: adaptive
                    duration: -1
                    generate_audio: true
              video-extension:
                summary: Video extension
                value:
                  model: happywan
                  input:
                    prompt: >-
                      Extend Video1 after its last frame so the red paper boat
                      glides past mossy stones into a sunlit clearing beneath
                      overhanging willow branches.
                    reference_video_urls:
                      - >-
                        https://storage.poyo.ai/models/wan-3-0/examples/edit-source-paper-boat-v1-48948bb58659.mp4
                    reference_task_type: extend
                    resolution: 720p
                    aspect_ratio: adaptive
                    duration: 5
                    generate_audio: true
                    output_format: mp4
      responses:
        '200':
          description: Task submitted successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/SubmitResponse'
        '400':
          description: Invalid request parameters
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '401':
          description: Unauthorized - Invalid API key
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
components:
  schemas:
    SubmitRequest:
      type: object
      required:
        - model
        - input
      additionalProperties: false
      properties:
        model:
          type: string
          enum:
            - happywan
            - happywan-prime
          description: >-
            Public model identifier: `happywan` (Standard) or `happywan-prime`
            (Prime faster turnaround).
        callback_url:
          type: string
          format: uri
          description: >-
            Webhook URL for finished or failed task notifications. Must be a
            publicly accessible HTTP or HTTPS link.
        input:
          type: object
          additionalProperties: false
          properties:
            prompt:
              type: string
              minLength: 1
              maxLength: 25000
              description: >-
                Scene, subject, motion, camera, dialogue, or edit instruction.
                Up to 25,000 characters. Required for text-to-video, video
                editing, and video extension. In reference workflows, refer to
                assets by type order such as `Image1`, `Video1`, and `Audio1`.
            image_urls:
              type: array
              minItems: 1
              maxItems: 2
              items:
                type: string
                format: uri
              description: >-
                Frame-guided mode. One image sets the opening frame; two images
                set the opening and closing frames. JPEG, JPG, PNG, BMP, WEBP,
                HEIC, HEIF, TIFF, or GIF, 240–8000 px per side, aspect ratio up
                to 8:1, up to 30 MB each. Each URL must be a publicly accessible
                HTTP or HTTPS link.
            last_frame_url:
              type: string
              format: uri
              description: >-
                Frame-guided mode. Sets the closing frame alone for
                last-frame-to-video generation, or pairs with a single opening
                frame in `image_urls`. JPEG, JPG, PNG, BMP, WEBP, HEIC, HEIF,
                TIFF, or GIF, 240–8000 px per side, aspect ratio up to 8:1, up
                to 30 MB. Must be a publicly accessible HTTP or HTTPS link.
            reference_image_urls:
              type: array
              minItems: 1
              maxItems: 50
              items:
                type: string
                format: uri
              description: >-
                Reference and editing mode. Up to 50 reference images. JPEG,
                JPG, PNG, BMP, WEBP, HEIC, HEIF, TIFF, or GIF, 240–8000 px per
                side, aspect ratio up to 8:1, up to 30 MB each. Each URL must be
                a publicly accessible HTTP or HTTPS link.
            reference_video_urls:
              type: array
              minItems: 1
              maxItems: 10
              items:
                type: string
                format: uri
              description: >-
                Reference, editing, and extension mode. Up to 10 MP4 or MOV
                videos (H.264/H.265, 24–60 fps, 240–4096 px per side, aspect
                ratio up to 8:1, up to 200 MB each), each 2–45 seconds and up to
                45 seconds in total. Required when `reference_task_type` is
                `edit` or `extend`. Each URL must be a publicly accessible HTTP
                or HTTPS link.
            reference_audio_urls:
              type: array
              minItems: 1
              maxItems: 10
              items:
                type: string
                format: uri
              description: >-
                Reference and editing mode. Up to 10 MP3 or WAV audio clips (up
                to 15 MB each), each 2–45 seconds and up to 45 seconds in total.
                Each URL must be a publicly accessible HTTP or HTTPS link.
            reference_task_type:
              type: string
              enum:
                - auto
                - reference
                - edit
                - extend
              default: auto
              description: >-
                Workflow selector. Text-to-video and frame-guided tasks use
                `auto`. Reference tasks default to `reference`, and accept
                `edit` (video editing with `aspect_ratio: adaptive` and
                `duration: -1`), `extend` (video extension with `aspect_ratio:
                adaptive` and source clips in `reference_video_urls` only), or
                `auto`.
            resolution:
              type: string
              enum:
                - 480p
                - 720p
                - 1080p
              default: 1080p
              description: 'Output resolution tier: `480p`, `720p`, or `1080p` (default).'
            aspect_ratio:
              type: string
              enum:
                - adaptive
                - '21:9'
                - '16:9'
                - '4:3'
                - '1:1'
                - '3:4'
                - '9:16'
              default: adaptive
              description: >-
                Output aspect ratio. `adaptive` (default) follows input media
                proportions and prompt intent; explicit ratios are `21:9`,
                `16:9`, `4:3`, `1:1`, `3:4`, and `9:16`. Video editing and
                extension tasks use `adaptive`.
            duration:
              anyOf:
                - type: integer
                  minimum: 2
                  maximum: 45
                - type: integer
                  enum:
                    - -1
              default: 5
              description: >-
                Output length in whole seconds from 2 to 45 (default `5`) for
                text-to-video, image-to-video, reference-to-video, and video
                extension. Video editing (`reference_task_type: edit`) uses `-1`
                so output duration follows the source video.
            generate_audio:
              type: boolean
              default: true
              description: >-
                `true` (default) generates synchronized dialogue, sound effects,
                and ambience; `false` outputs a video-only file.
            return_last_frame:
              type: boolean
              default: false
              description: >-
                `true` returns the final video frame as a JPEG image alongside
                the generated video; `false` (default) returns the video file.
            output_format:
              type: string
              enum:
                - mp4
                - mov
              default: mp4
              description: 'Output video container format: `mp4` (default) or `mov`.'
    SubmitResponse:
      type: object
      required:
        - code
        - data
      properties:
        code:
          type: integer
          example: 200
          enum:
            - 200
            - 400
            - 401
            - 402
            - 403
            - 404
            - 408
            - 429
            - 500
            - 502
            - 503
          description: >-
            Business status code. `200` means success; any other value means the
            request failed.


            - `200`: Success

            - `400`: Invalid request parameters

            - `401`: Missing or invalid API key

            - `402`: Insufficient credits

            - `403`: Permission denied

            - `404`: Resource not found

            - `408`: Request timeout

            - `429`: Rate limit exceeded

            - `500`: Internal server error

            - `502`: Upstream service error

            - `503`: Service unavailable


            See [Error Codes](/api-manual/error-codes) for details.
        data:
          type: object
          required:
            - task_id
            - status
            - created_time
          properties:
            task_id:
              type: string
            status:
              type: string
              enum:
                - not_started
                - running
                - finished
                - failed
              example: not_started
              description: >-
                Task status. Always `not_started` right after submission. Use
                [Query Task Status](/api-manual/task-management/status) or
                `callback_url` to get later states.
            created_time:
              type: string
              format: date-time
    ErrorResponse:
      type: object
      required:
        - code
        - error
      properties:
        code:
          type: integer
          example: 400
          enum:
            - 200
            - 400
            - 401
            - 402
            - 403
            - 404
            - 408
            - 429
            - 500
            - 502
            - 503
          description: Business status code.
        error:
          type: object
          required:
            - message
            - type
          properties:
            message:
              type: string
              example: Invalid request parameters
            type:
              type: string
              example: invalid_request_error
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: API Key
      description: >-
        All API endpoints require Bearer Token authentication.


        Create an API key: sign in to PoYo, open **Dashboard → API Key** at
        [poyo.ai/dashboard/api-key](https://poyo.ai/dashboard/api-key), and
        click to create a key.


        Add it to the request header:


        ```

        Authorization: Bearer PoYo_API_KEY

        ```

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.