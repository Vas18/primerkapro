# Seedance 2.5 (Poyo) - `seedance-2.5`

Our notes first, the provider's page below (saved 2026-12-04). Not used through Poyo yet.

Sources:
- https://docs.poyo.ai/api-manual/video-series/seedance-2.5.md (API)
- https://poyo.ai/pricing (price)

Compared across providers in `../seedance-2.5--providers-compared.md`.

## Price (2026-12-04)

| | 480p | 720p | 1080p | 4K |
|---|---|---|---|---|
| No video input | 28 cr = $0.140/s | 63 cr = $0.315/s | **114 cr = $0.570/s** | 251 cr = $1.25/s |
| With video input (per billed second) | 17 cr = $0.085 | 38 cr = $0.190 | 68.5 cr = $0.343 | 155 cr = $0.775 |

1 credit = $0.005. 4 s at 1080p from frames = 456 credits = $2.28. "Extra 10% off on large top-ups."

## Call

`POST https://api.poyo.ai/api/generate/submit`, `{ "model": "seedance-2.5", "input": { ... } }`, result through
`GET https://api.poyo.ai/api/generate/status/{task_id}` -> `data.files[0].file_url`.

- Required: `prompt`, `duration` (4-30), `resolution` (`480p`, `720p`, `1080p`, `4k`).
- Frames: `image_urls` (first, optional last) with `aspect_ratio: "auto"`.
- References: `reference_image_urls` (30), `reference_video_urls` (10), `reference_audio_urls` (10), 50 files in
  total; name them in the prompt as `@Image1`, `@Video1`, `@Audio1`. Audio needs an image or video beside it.
- `aspect_ratio`: `auto`, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16. `generate_audio` boolean (send `false` for silent).
- No draft mode in Poyo's schema.

---

> ## Documentation Index
> Fetch the complete documentation index at: https://docs.poyo.ai/llms.txt
> Use this file to discover all available pages before exploring further.

# Seedance 2.5

> The Seedance 2.5 API generates a 4–30 second video from text, first and last frames, or image, video, and audio references at 480p, 720p, 1080p, or 4k.

> [!TIP]
>
> 1. After submission, a `task_id` will be returned. If you provided a `callback_url`, when the task status becomes `finished` or `failed`, a POST request will be sent to the `callback_url`.
> 2. Regardless of whether `callback_url` is provided, you can retrieve the result through the unified [Query Task Status](https://docs.poyo.ai/api-manual/task-management/status.md) endpoint.

## Models

Use `seedance-2.5` for text-to-video, first/last-frame generation, and multimodal reference-to-video.

## Input modes

* For text-to-video, send the prompt and generation settings.
* Use `image_urls` with one starting frame and an optional ending frame.
* Use `reference_image_urls`, `reference_video_urls`, and `reference_audio_urls` for multimodal references. Mention them in the prompt as `@Image1`, `@Video1`, or `@Audio1`.

## Notes

* `prompt`, `duration`, and `resolution` are required.
* `duration` accepts integer values from 4 to 30 seconds.
* `resolution` accepts `480p`, `720p`, `1080p`, or `4k`.
* `image_urls` accepts up to two images. Frame mode and reference mode are separate input modes, and frame mode uses `aspect_ratio: auto`.
* Reference mode accepts up to 30 images, 10 videos, and 10 audio files, with at most 50 files in total.
* Audio references require at least one reference image or video.
* `aspect_ratio` accepts `auto`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, or `9:16`.
* All media URLs must be publicly accessible and directly downloadable.


## OpenAPI

````yaml api-manual/video-series/seedance-2.5.json POST /api/generate/submit
openapi: 3.0.0
info:
  title: PoYo AI - Seedance 2.5 API
  description: >-
    The Seedance 2.5 API generates a 4–30 second video from text, first and last
    frames, or image, video, and audio references at 480p, 720p, or 1080p.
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
        - Seedance 2.5
      summary: Submit a Seedance 2.5 video task
      operationId: submitSeedance25Task
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/SubmitRequest'
            examples:
              text-to-video:
                value:
                  model: seedance-2.5
                  input:
                    prompt: A cinematic aerial view of a city at night
                    duration: 5
                    resolution: 1080p
                    aspect_ratio: '16:9'
                    generate_audio: true
              first-last-frame:
                value:
                  model: seedance-2.5
                  input:
                    prompt: Transition smoothly between the two frames
                    image_urls:
                      - https://example.com/first.jpg
                      - https://example.com/last.jpg
                    duration: 5
                    resolution: 720p
              reference-to-video:
                value:
                  model: seedance-2.5
                  input:
                    prompt: Use @Video1 for motion and @Audio1 for rhythm
                    reference_video_urls:
                      - https://example.com/reference.mp4
                    reference_audio_urls:
                      - https://example.com/reference.wav
                    duration: 5
                    resolution: 480p
      responses:
        '200':
          description: Task submitted successfully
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
      properties:
        model:
          type: string
          enum:
            - seedance-2.5
        callback_url:
          type: string
          format: uri
        input:
          type: object
          additionalProperties: false
          required:
            - prompt
            - duration
            - resolution
          properties:
            prompt:
              type: string
              minLength: 1
            image_urls:
              type: array
              maxItems: 2
              items:
                type: string
                format: uri
            reference_image_urls:
              type: array
              maxItems: 30
              items:
                type: string
                format: uri
            reference_video_urls:
              type: array
              maxItems: 10
              items:
                type: string
                format: uri
            reference_audio_urls:
              type: array
              maxItems: 10
              items:
                type: string
                format: uri
            resolution:
              type: string
              enum:
                - 480p
                - 720p
                - 1080p
                - 4k
            duration:
              type: integer
              minimum: 4
              maximum: 30
            aspect_ratio:
              type: string
              enum:
                - auto
                - '21:9'
                - '16:9'
                - '4:3'
                - '1:1'
                - '3:4'
                - '9:16'
            generate_audio:
              type: boolean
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
          description: >-
            Business status code. `200` means success; any other value means the
            request failed. Always check this field: some validation errors
            return HTTP 200 with `code: 400` in the body.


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

        Authorization: Bearer YOUR_API_KEY

        ```

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.