# Happy Wan 1.0 and Happy Wan 1.0 Prime (Evolink) - Alibaba video, 2-45 s, 480p-1080p, with sound

Our notes first, the provider's pages below (saved 2026-12-08, not yet tested by us).

Sources:
- https://evolink.ai/happy-wan, https://evolink.ai/happy-wan-prime (price)
- https://evolink.ai/api-reference/happy-wan/happywan-1.0-text-to-video.md
- https://evolink.ai/api-reference/happy-wan/happywan-1.0-image-to-video.md
- https://evolink.ai/api-reference/happy-wan/happywan-1.0-prime-text-to-video.md
- https://evolink.ai/api-reference/happy-wan/happywan-1.0-prime-image-to-video.md
- https://evolink.ai/api-reference/happy-wan/happywan-1.0-reference-video.md (not saved here)
- https://evolink.ai/docs/en/api-manual/task-management/get-task-detail.md (result)

Compared across providers in `../happywan--providers-compared.md`.

## Price (2026-12-08), 1 credit ~ $0.0147

| Per second | 480p | 720p | 1080p |
|---|---|---|---|
| Standard, output | 3.23 cr = $0.0475 | 6.46 cr = $0.095 | 12.92 cr = $0.190 |
| Prime, output | 4.624 cr = $0.068 | 9.5255 cr = $0.141 | 19.0509 cr = $0.281 |

- Standard is 5% under Alibaba's list price ($0.05 / $0.10 / $0.20); Prime is at list price.
- Input frames, image and audio references are free. Reference and edit input video seconds are added: at the
  output rate on Standard, at 60% of it on Prime. Extend bills only the new seconds; the source clip is free.
- `duration: -1` (the model picks the length) reserves 45 s of credits and refunds the rest when it finishes.
- Sound on or off, mp4 or mov: same price. "Failed tasks are refunded in full."
- Examples: 4 s 1080p Standard = $0.76; 5 s 720p = $0.475 Standard, $0.701 Prime.

## Call

`POST https://api.evolink.ai/v1/videos/generations`, `Authorization: Bearer <key>`. Fields at the top level of the
body (no `input` wrapper); the mode is the model id:

| Mode | Standard | Prime |
|---|---|---|
| Text | `happywan-1.0-text-to-video` | `happywan-1.0-prime-text-to-video` |
| First / last frame | `happywan-1.0-image-to-video` | `happywan-1.0-prime-image-to-video` |
| References | `happywan-1.0-reference-video` | `happywan-1.0-prime-reference-video` |
| Edit | `happywan-1.0-video-edit` | `happywan-1.0-prime-video-edit` |
| Extend | `happywan-1.0-video-extend` | `happywan-1.0-prime-video-extend` |

| Field (image-to-video) | Notes |
|---|---|
| `prompt` | optional, up to 25,000 chars |
| `image_start`, `image_end` | first / last frame; `image_end` may go alone |
| `image_urls` | the alternative: `[first, last]`, at most 2 |
| `duration` | 2-45, default 5; `-1` = model picks (reserves 45 s) |
| `aspect_ratio` | `adaptive` (default), `16:9`, `9:16`, `1:1`, `4:3`, `3:4`, `21:9` |
| `quality` | `480p`, `720p` (default), `1080p` - note: the field is `quality`, and the default is 720p, not 1080p |
| `generate_audio` | default `true` |
| `output_format` | `mp4` / `mov` |

No `seed` (ignored) and no `return_last_frame` here, unlike Poyo and Kie.

## Result

`GET https://api.evolink.ai/v1/tasks/{task_id}` -> `results[0]`; the link lives 7 days.

---

> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Happy Wan 1.0 Text-to-Video

> Generate video from a text prompt, 2-45 seconds or smart duration
- Media fields are not accepted; use [Happy Wan 1.0 Image-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-image-to-video.md) or [Happy Wan 1.0 Reference-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-reference-video.md) instead
- Asynchronous processing mode, use the returned task ID to [query status](https://evolink.ai/docs/en/api-manual/task-management/get-task-detail)
- Generated video links are valid for 7 days, please save them promptly. In rare cases, generated results are delivered via official original links, which may expire in less than 7 days.
- `seed` is not supported in this generation and is ignored

## Billing

- **Billing formula**: billed duration = output video duration, billed per second
- **Resolution multiplier**: `480p` = 1x (baseline), `720p` = 2x, `1080p` = 4x
- When `duration` is `-1` (smart duration), credits are pre-authorized at the `45`-second cap; once the task succeeds it is settled against the actual output duration and the difference is refunded automatically
- Turning the audio track on or off, or choosing `mov` instead of `mp4`, **costs the same**
- **Failed tasks are not billed**, the frozen credits are refunded in full



## OpenAPI

````yaml en/api-manual/video-series/happywan1.0/happywan-1.0-text-to-video.json POST /v1/videos/generations
openapi: "3.1.0"
info:
  title: "Happy Wan 1.0 Text-to-Video API"
  description: "Happy Wan 1.0 text-to-video"
  license:
    name: "MIT"
  version: "1.0.0"
servers:
  - url: "https://api.evolink.ai"
    description: "Production"
security:
  - bearerAuth: []
tags:
  - name: "Video Generation"
    description: "AI video generation endpoints"
paths:
  /v1/videos/generations:
    post:
      tags:
        - "Video Generation"
      summary: "Happy Wan 1.0 Text-to-Video"
      description: |-
        - Generate video from a text prompt, 2-45 seconds or smart duration
        - Media fields are not accepted; use [Happy Wan 1.0 Image-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-image-to-video.md) or [Happy Wan 1.0 Reference-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-reference-video.md) instead
        - Asynchronous processing mode, use the returned task ID to [query status](https://evolink.ai/docs/en/api-manual/task-management/get-task-detail)
        - Generated video links are valid for 7 days, please save them promptly. In rare cases, generated results are delivered via official original links, which may expire in less than 7 days.
        - `seed` is not supported in this generation and is ignored

        ## Billing

        - **Billing formula**: billed duration = output video duration, billed per second
        - **Resolution multiplier**: `480p` = 1x (baseline), `720p` = 2x, `1080p` = 4x
        - When `duration` is `-1` (smart duration), credits are pre-authorized at the `45`-second cap; once the task succeeds it is settled against the actual output duration and the difference is refunded automatically
        - Turning the audio track on or off, or choosing `mov` instead of `mp4`, **costs the same**
        - **Failed tasks are not billed**, the frozen credits are refunded in full
      operationId: "createHappyWan10TextToVideo"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/VideoGenerationRequest"
            examples:
              basic:
                summary: "Text-to-Video example"
                value:
                  model: "happywan-1.0-text-to-video"
                  prompt: "A kitten runs across a rooftop in the moonlight, city neon flickers, cinematic"
                  duration: 5
                  quality: "720p"
                  aspect_ratio: "16:9"
                  generate_audio: true
      responses:
        '200':
          description: Video generation task created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VideoGenerationResponse'
        '400':
          description: Invalid request parameters
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_parameter
                  message: Invalid request parameters
                  type: invalid_request_error
        '401':
          description: Unauthenticated, invalid or expired token
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: unauthorized
                  message: Invalid or expired token
                  type: authentication_error
        '402':
          description: Insufficient quota, recharge required
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: insufficient_quota
                  message: Insufficient quota. Please top up your account.
                  type: insufficient_quota
        '403':
          description: Access denied
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: model_access_denied
                  message: 'Token does not have access to model: happywan-1.0-text-to-video'
                  type: invalid_request_error
        '429':
          description: Rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: rate_limit_exceeded
                  message: Too many requests, please try again later
                  type: rate_limit_error
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: internal_error
                  message: Internal server error
                  type: api_error
components:
  schemas:
    VideoGenerationRequest:
      type: "object"
      required:
        - "model"
        - "prompt"
      properties:
        model:
          type: "string"
          description: "Model name, fixed to `happywan-1.0-text-to-video`"
          enum:
            - "happywan-1.0-text-to-video"
          example: "happywan-1.0-text-to-video"
          default: "happywan-1.0-text-to-video"
        prompt:
          type: "string"
          description: "Text prompt. Required. Maximum length `25000` characters (anything beyond is truncated automatically) and at most `60000` bytes in UTF-8 — about 20000 Chinese characters; longer prompts are rejected with 400. Refer to inputs as \"Image 1\", \"Video 1\", \"Audio 1\" (1-based, counted independently per type)."
          example: "A kitten runs across a rooftop in the moonlight, city neon flickers, cinematic"
        duration:
          type: "integer"
          oneOf:
            - const: -1
            - minimum: 2
              maximum: 45
          default: 5
          description: "Output duration in seconds: an integer in `[2, 45]`, or `-1` for smart duration (the model picks the length; credits are reserved at the 45-second cap)."
          example: 5
        aspect_ratio:
          type: "string"
          enum:
            - "adaptive"
            - "16:9"
            - "9:16"
            - "1:1"
            - "4:3"
            - "3:4"
            - "21:9"
          default: "adaptive"
          description: "Output aspect ratio. `adaptive` lets the model choose from the input and prompt."
          example: "16:9"
        quality:
          type: "string"
          enum:
            - "480p"
            - "720p"
            - "1080p"
          default: "720p"
          description: "Output resolution. Billing multiplier: `480p` = 1x (baseline), `720p` = 2x, `1080p` = 4x. Defaults to `720p`."
          example: "720p"
        generate_audio:
          type: "boolean"
          default: true
          description: "Whether the generated video has an audio track. Same price either way."
          example: true
        output_format:
          type: "string"
          enum:
            - "mp4"
            - "mov"
          default: "mp4"
          description: "Container of the generated video. Same price either way."
          example: "mp4"
        callback_url:
          type: "string"
          format: "uri"
          description: "HTTPS callback URL for task completion notification. A 2xx response is considered successful; other status codes trigger retries."
          example: "https://your-domain.com/webhooks/video-task-completed"
    VideoGenerationResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1761313744
        id:
          type: string
          description: Task ID
          example: task-unified-1774857405-abc123
        model:
          type: string
          description: Actual model name used
          example: happywan-1.0-text-to-video
        object:
          type: string
          enum:
            - video.generation.task
          description: Specific task type
        progress:
          type: integer
          description: Task progress percentage (0-100)
          minimum: 0
          maximum: 100
          example: 0
        status:
          type: string
          description: Task status
          enum:
            - pending
            - processing
            - completed
            - failed
          example: pending
        task_info:
          $ref: '#/components/schemas/VideoTaskInfo'
          description: Video task details
        type:
          type: string
          enum:
            - text
            - image
            - audio
            - video
          description: Task output type
          example: video
        usage:
          $ref: '#/components/schemas/VideoUsage'
          description: Usage and billing information
    ErrorResponse:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
              description: Error code identifier
            message:
              type: string
              description: Error description
            type:
              type: string
              description: Error type
    VideoTaskInfo:
      type: object
      properties:
        can_cancel:
          type: boolean
          description: Whether the task can be cancelled. Always `false` for Happy Wan 1.0 (no upstream cancellation).
          example: false
        estimated_time:
          type: integer
          description: Estimated completion time (seconds)
          minimum: 0
          example: 3600
        video_duration:
          type: integer
          description: Video duration (seconds)
          example: 8
    VideoUsage:
      type: object
      description: Usage and billing information
      properties:
        billing_rule:
          type: string
          description: Billing rule
          enum:
            - per_call
            - per_token
            - per_second
          example: per_second
        credits_reserved:
          type: number
          description: Estimated credits consumed
          minimum: 0
          example: 50
        user_group:
          type: string
          description: User group category
          example: default
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        ##All endpoints require Bearer Token authentication##


        **Get API Key:**


        Visit the [API Key Management Page](https://evolink.ai/dashboard/keys)
        to obtain your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````




> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Query Task Status

> Query the status, progress, and result information of asynchronous tasks by task ID



## OpenAPI

````yaml en/api-manual/task-management/get-task-detail.json get /v1/tasks/{task_id}
openapi: 3.1.0
info:
  title: Get Task Details API
  description: >-
    Query the status, progress, and result information of asynchronous tasks by
    task ID
  license:
    name: MIT
  version: 1.0.0
servers:
  - url: https://api.evolink.ai
    description: Production environment
security:
  - bearerAuth: []
tags:
  - name: Task Management
    description: Asynchronous task management related APIs
paths:
  /v1/tasks/{task_id}:
    get:
      tags:
        - Task Management
      summary: Query Task Status
      description: >-
        Query the status, progress, and result information of asynchronous tasks
        by task ID
      operationId: getTaskDetail
      parameters:
        - name: task_id
          in: path
          required: true
          schema:
            type: string
          description: >-
            Task ID, ignore {} when querying, append the id from the async task
            response body at the end of the path
          example: task-unified-1756817821-4x3rx6ny
      responses:
        '200':
          description: Task status details
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/TaskDetailResponse'
        '400':
          description: Request parameter error, format error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_task_id
                  message: Invalid task ID format, must start with 'task-unified-'
                  type: invalid_request_error
                  param: task_id
        '401':
          description: Unauthenticated, token invalid or expired
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: unauthorized
                  message: Authentication required
                  type: authentication_error
        '402':
          description: Insufficient quota, recharge required
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: quota_exceeded
                  message: Insufficient quota. Please top up your account.
                  type: insufficient_quota
        '403':
          description: No permission to access
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: permission_denied
                  message: You don't have permission to access this task
                  type: invalid_request_error
        '404':
          description: Resource does not exist
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: task_not_found
                  message: The requested task could not be found
                  type: invalid_request_error
        '429':
          description: Request rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: rate_limit_exceeded
                  message: Rate limit exceeded
                  type: evo_api_error
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: internal_error
                  message: Failed to retrieve task status
                  type: api_error
components:
  schemas:
    TaskDetailResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1756817821
        id:
          type: string
          description: Task ID
          example: task-unified-1756817821-4x3rx6ny
        model:
          type: string
          description: Model used
          example: happywan-1.0-text-to-video
        object:
          type: string
          description: Task type
          enum:
            - image.generation.task
            - video.generation.task
            - audio.generation.task
          example: image.generation.task
        progress:
          type: integer
          minimum: 0
          maximum: 100
          description: Task progress percentage
          example: 100
        results:
          type: array
          items:
            type: string
            format: uri
          description: Task result list (provided when completed)
          example:
            - http://example.com/image.jpg
        status:
          type: string
          description: Task status
          enum:
            - pending
            - processing
            - completed
            - failed
          example: completed
        error:
          type: object
          nullable: true
          description: >-
            Error information when the task fails (only present when status is
            "failed"). Note: error.code here is a string-type business error
            code, different from HTTP status codes. See the Error Codes
            Reference for the complete list.
          properties:
            code:
              type: string
              description: Business error code (string type)
              example: content_policy_violation
            message:
              type: string
              description: User-friendly error description with troubleshooting tips
              example: |-
                Content policy violation.
                Your request was blocked by safety filters.
            type:
              type: string
              description: Error type identifier, always "task_error"
              example: task_error
        task_info:
          type: object
          description: Task detailed information
          properties:
            can_cancel:
              type: boolean
              description: Whether the task can be cancelled
              example: false
        type:
          type: string
          description: Task type
          enum:
            - image
            - video
            - audio
            - text
          example: image
    ErrorResponse:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
              description: Error code (string type)
              example: invalid_task_id
            message:
              type: string
              description: Error description message
              example: Invalid task ID format
            type:
              type: string
              description: Error type
              example: invalid_request_error
            param:
              type: string
              description: Related parameter name
              example: task_id
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        ##All APIs require Bearer Token authentication##


        **Get API Key:**


        Visit [API Key Management Page](https://evolink.ai/dashboard/keys) to
        get your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````


---

> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Happy Wan 1.0 Image-to-Video

> Animate a first frame (`image_start`), a last frame (`image_end`), or both
- **Last-frame-only is supported**: send `image_end` without `image_start` and the video ends on that frame
- Reference videos and audio are not accepted; use [Happy Wan 1.0 Reference-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-reference-video.md) instead
- Asynchronous processing mode, use the returned task ID to [query status](https://evolink.ai/docs/en/api-manual/task-management/get-task-detail)
- Generated video links are valid for 7 days, please save them promptly. In rare cases, generated results are delivered via official original links, which may expire in less than 7 days.
- `seed` is not supported in this generation and is ignored

## Billing

- **Billing formula**: billed duration = output video duration, billed per second
- Input frames are **not billed**
- **Resolution multiplier**: `480p` = 1x (baseline), `720p` = 2x, `1080p` = 4x
- When `duration` is `-1` (smart duration), credits are pre-authorized at the `45`-second cap; once the task succeeds it is settled against the actual output duration and the difference is refunded automatically
- Turning the audio track on or off, or choosing `mov` instead of `mp4`, **costs the same**
- **Failed tasks are not billed**, the frozen credits are refunded in full



## OpenAPI

````yaml en/api-manual/video-series/happywan1.0/happywan-1.0-image-to-video.json POST /v1/videos/generations
openapi: "3.1.0"
info:
  title: "Happy Wan 1.0 Image-to-Video API"
  description: "Happy Wan 1.0 image-to-video"
  license:
    name: "MIT"
  version: "1.0.0"
servers:
  - url: "https://api.evolink.ai"
    description: "Production"
security:
  - bearerAuth: []
tags:
  - name: "Video Generation"
    description: "AI video generation endpoints"
paths:
  /v1/videos/generations:
    post:
      tags:
        - "Video Generation"
      summary: "Happy Wan 1.0 Image-to-Video"
      description: |-
        - Animate a first frame (`image_start`), a last frame (`image_end`), or both
        - **Last-frame-only is supported**: send `image_end` without `image_start` and the video ends on that frame
        - Reference videos and audio are not accepted; use [Happy Wan 1.0 Reference-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-reference-video.md) instead
        - Asynchronous processing mode, use the returned task ID to [query status](https://evolink.ai/docs/en/api-manual/task-management/get-task-detail)
        - Generated video links are valid for 7 days, please save them promptly. In rare cases, generated results are delivered via official original links, which may expire in less than 7 days.
        - `seed` is not supported in this generation and is ignored

        ## Billing

        - **Billing formula**: billed duration = output video duration, billed per second
        - Input frames are **not billed**
        - **Resolution multiplier**: `480p` = 1x (baseline), `720p` = 2x, `1080p` = 4x
        - When `duration` is `-1` (smart duration), credits are pre-authorized at the `45`-second cap; once the task succeeds it is settled against the actual output duration and the difference is refunded automatically
        - Turning the audio track on or off, or choosing `mov` instead of `mp4`, **costs the same**
        - **Failed tasks are not billed**, the frozen credits are refunded in full
      operationId: "createHappyWan10ImageToVideo"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/VideoGenerationRequest"
            examples:
              basic:
                summary: "Image-to-Video example"
                value:
                  model: "happywan-1.0-image-to-video"
                  prompt: "The camera slowly pushes in as the subject turns towards the light"
                  image_start: "https://example.com/first-frame.jpg"
                  duration: 5
                  quality: "720p"
              last_frame_only:
                summary: "Last frame only"
                value:
                  model: "happywan-1.0-image-to-video"
                  prompt: "The scene settles into this final composition"
                  image_end: "https://example.com/last-frame.jpg"
                  duration: 5
      responses:
        '200':
          description: Video generation task created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VideoGenerationResponse'
        '400':
          description: Invalid request parameters
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_parameter
                  message: Invalid request parameters
                  type: invalid_request_error
        '401':
          description: Unauthenticated, invalid or expired token
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: unauthorized
                  message: Invalid or expired token
                  type: authentication_error
        '402':
          description: Insufficient quota, recharge required
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: insufficient_quota
                  message: Insufficient quota. Please top up your account.
                  type: insufficient_quota
        '403':
          description: Access denied
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: model_access_denied
                  message: 'Token does not have access to model: happywan-1.0-image-to-video'
                  type: invalid_request_error
        '429':
          description: Rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: rate_limit_exceeded
                  message: Too many requests, please try again later
                  type: rate_limit_error
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: internal_error
                  message: Internal server error
                  type: api_error
components:
  schemas:
    VideoGenerationRequest:
      type: "object"
      required:
        - "model"
      anyOf:
        - required: ["image_start"]
        - required: ["image_end"]
        - required: ["image_urls"]
      properties:
        model:
          type: "string"
          description: "Model name, fixed to `happywan-1.0-image-to-video`"
          enum:
            - "happywan-1.0-image-to-video"
          example: "happywan-1.0-image-to-video"
          default: "happywan-1.0-image-to-video"
        prompt:
          type: "string"
          description: "Text prompt. Optional. Maximum length `25000` characters (anything beyond is truncated automatically) and at most `60000` bytes in UTF-8 — about 20000 Chinese characters; longer prompts are rejected with 400. Refer to inputs as \"Image 1\", \"Video 1\", \"Audio 1\" (1-based, counted independently per type)."
          example: "The camera slowly pushes in as the subject turns towards the light"
        image_start:
          type: "string"
          format: "uri"
          description: "First frame image URL. Required unless `image_end` is supplied."
          example: "https://example.com/first-frame.jpg"
        image_end:
          type: "string"
          format: "uri"
          description: "Last frame image URL. Can be used alone (last-frame-only) or with `image_start`."
          example: "https://example.com/last-frame.jpg"
        image_urls:
          type: "array"
          items:
            type: "string"
            format: "uri"
          minItems: 1
          maxItems: 2
          description: "Alternative container: `image_urls[0]` is the first frame and `image_urls[1]` the last frame. At most 2 images in total."
        duration:
          type: "integer"
          oneOf:
            - const: -1
            - minimum: 2
              maximum: 45
          default: 5
          description: "Output duration in seconds: an integer in `[2, 45]`, or `-1` for smart duration (the model picks the length; credits are reserved at the 45-second cap)."
          example: 5
        aspect_ratio:
          type: "string"
          enum:
            - "adaptive"
            - "16:9"
            - "9:16"
            - "1:1"
            - "4:3"
            - "3:4"
            - "21:9"
          default: "adaptive"
          description: "Output aspect ratio. `adaptive` lets the model choose from the input and prompt."
          example: "adaptive"
        quality:
          type: "string"
          enum:
            - "480p"
            - "720p"
            - "1080p"
          default: "720p"
          description: "Output resolution. Billing multiplier: `480p` = 1x (baseline), `720p` = 2x, `1080p` = 4x. Defaults to `720p`."
          example: "720p"
        generate_audio:
          type: "boolean"
          default: true
          description: "Whether the generated video has an audio track. Same price either way."
          example: true
        output_format:
          type: "string"
          enum:
            - "mp4"
            - "mov"
          default: "mp4"
          description: "Container of the generated video. Same price either way."
          example: "mp4"
        callback_url:
          type: "string"
          format: "uri"
          description: "HTTPS callback URL for task completion notification. A 2xx response is considered successful; other status codes trigger retries."
          example: "https://your-domain.com/webhooks/video-task-completed"
    VideoGenerationResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1761313744
        id:
          type: string
          description: Task ID
          example: task-unified-1774857405-abc123
        model:
          type: string
          description: Actual model name used
          example: happywan-1.0-image-to-video
        object:
          type: string
          enum:
            - video.generation.task
          description: Specific task type
        progress:
          type: integer
          description: Task progress percentage (0-100)
          minimum: 0
          maximum: 100
          example: 0
        status:
          type: string
          description: Task status
          enum:
            - pending
            - processing
            - completed
            - failed
          example: pending
        task_info:
          $ref: '#/components/schemas/VideoTaskInfo'
          description: Video task details
        type:
          type: string
          enum:
            - text
            - image
            - audio
            - video
          description: Task output type
          example: video
        usage:
          $ref: '#/components/schemas/VideoUsage'
          description: Usage and billing information
    ErrorResponse:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
              description: Error code identifier
            message:
              type: string
              description: Error description
            type:
              type: string
              description: Error type
    VideoTaskInfo:
      type: object
      properties:
        can_cancel:
          type: boolean
          description: Whether the task can be cancelled. Always `false` for Happy Wan 1.0 (no upstream cancellation).
          example: false
        estimated_time:
          type: integer
          description: Estimated completion time (seconds)
          minimum: 0
          example: 3600
        video_duration:
          type: integer
          description: Video duration (seconds)
          example: 8
    VideoUsage:
      type: object
      description: Usage and billing information
      properties:
        billing_rule:
          type: string
          description: Billing rule
          enum:
            - per_call
            - per_token
            - per_second
          example: per_second
        credits_reserved:
          type: number
          description: Estimated credits consumed
          minimum: 0
          example: 50
        user_group:
          type: string
          description: User group category
          example: default
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        ##All endpoints require Bearer Token authentication##


        **Get API Key:**


        Visit the [API Key Management Page](https://evolink.ai/dashboard/keys)
        to obtain your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````




> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Query Task Status

> Query the status, progress, and result information of asynchronous tasks by task ID



## OpenAPI

````yaml en/api-manual/task-management/get-task-detail.json get /v1/tasks/{task_id}
openapi: 3.1.0
info:
  title: Get Task Details API
  description: >-
    Query the status, progress, and result information of asynchronous tasks by
    task ID
  license:
    name: MIT
  version: 1.0.0
servers:
  - url: https://api.evolink.ai
    description: Production environment
security:
  - bearerAuth: []
tags:
  - name: Task Management
    description: Asynchronous task management related APIs
paths:
  /v1/tasks/{task_id}:
    get:
      tags:
        - Task Management
      summary: Query Task Status
      description: >-
        Query the status, progress, and result information of asynchronous tasks
        by task ID
      operationId: getTaskDetail
      parameters:
        - name: task_id
          in: path
          required: true
          schema:
            type: string
          description: >-
            Task ID, ignore {} when querying, append the id from the async task
            response body at the end of the path
          example: task-unified-1756817821-4x3rx6ny
      responses:
        '200':
          description: Task status details
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/TaskDetailResponse'
        '400':
          description: Request parameter error, format error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_task_id
                  message: Invalid task ID format, must start with 'task-unified-'
                  type: invalid_request_error
                  param: task_id
        '401':
          description: Unauthenticated, token invalid or expired
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: unauthorized
                  message: Authentication required
                  type: authentication_error
        '402':
          description: Insufficient quota, recharge required
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: quota_exceeded
                  message: Insufficient quota. Please top up your account.
                  type: insufficient_quota
        '403':
          description: No permission to access
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: permission_denied
                  message: You don't have permission to access this task
                  type: invalid_request_error
        '404':
          description: Resource does not exist
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: task_not_found
                  message: The requested task could not be found
                  type: invalid_request_error
        '429':
          description: Request rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: rate_limit_exceeded
                  message: Rate limit exceeded
                  type: evo_api_error
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: internal_error
                  message: Failed to retrieve task status
                  type: api_error
components:
  schemas:
    TaskDetailResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1756817821
        id:
          type: string
          description: Task ID
          example: task-unified-1756817821-4x3rx6ny
        model:
          type: string
          description: Model used
          example: happywan-1.0-image-to-video
        object:
          type: string
          description: Task type
          enum:
            - image.generation.task
            - video.generation.task
            - audio.generation.task
          example: image.generation.task
        progress:
          type: integer
          minimum: 0
          maximum: 100
          description: Task progress percentage
          example: 100
        results:
          type: array
          items:
            type: string
            format: uri
          description: Task result list (provided when completed)
          example:
            - http://example.com/image.jpg
        status:
          type: string
          description: Task status
          enum:
            - pending
            - processing
            - completed
            - failed
          example: completed
        error:
          type: object
          nullable: true
          description: >-
            Error information when the task fails (only present when status is
            "failed"). Note: error.code here is a string-type business error
            code, different from HTTP status codes. See the Error Codes
            Reference for the complete list.
          properties:
            code:
              type: string
              description: Business error code (string type)
              example: content_policy_violation
            message:
              type: string
              description: User-friendly error description with troubleshooting tips
              example: |-
                Content policy violation.
                Your request was blocked by safety filters.
            type:
              type: string
              description: Error type identifier, always "task_error"
              example: task_error
        task_info:
          type: object
          description: Task detailed information
          properties:
            can_cancel:
              type: boolean
              description: Whether the task can be cancelled
              example: false
        type:
          type: string
          description: Task type
          enum:
            - image
            - video
            - audio
            - text
          example: image
    ErrorResponse:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
              description: Error code (string type)
              example: invalid_task_id
            message:
              type: string
              description: Error description message
              example: Invalid task ID format
            type:
              type: string
              description: Error type
              example: invalid_request_error
            param:
              type: string
              description: Related parameter name
              example: task_id
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        ##All APIs require Bearer Token authentication##


        **Get API Key:**


        Visit [API Key Management Page](https://evolink.ai/dashboard/keys) to
        get your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````


---

> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Happy Wan 1.0 Prime Text-to-Video

> Generate video from a text prompt, 2-45 seconds or smart duration
- Media fields are not accepted; use [Happy Wan 1.0 Prime Image-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-prime-image-to-video.md) or [Happy Wan 1.0 Prime Reference-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-prime-reference-video.md) instead
- Asynchronous processing mode, use the returned task ID to [query status](https://evolink.ai/docs/en/api-manual/task-management/get-task-detail)
- Generated video links are valid for 7 days, please save them promptly. In rare cases, generated results are delivered via official original links, which may expire in less than 7 days.
- `seed` is not supported in this generation and is ignored

## Billing

- **Billing formula**: billed duration = output video duration, billed per second
- **Resolution multiplier**: `480p` = 1x (baseline), `720p` = 2.06x, `1080p` = 4.12x
- When `duration` is `-1` (smart duration), credits are pre-authorized at the `45`-second cap; once the task succeeds it is settled against the actual output duration and the difference is refunded automatically
- Turning the audio track on or off, or choosing `mov` instead of `mp4`, **costs the same**
- **Failed tasks are not billed**, the frozen credits are refunded in full



## OpenAPI

````yaml en/api-manual/video-series/happywan1.0/happywan-1.0-prime-text-to-video.json POST /v1/videos/generations
openapi: "3.1.0"
info:
  title: "Happy Wan 1.0 Prime Text-to-Video API"
  description: "Happy Wan 1.0 Prime text-to-video"
  license:
    name: "MIT"
  version: "1.0.0"
servers:
  - url: "https://api.evolink.ai"
    description: "Production"
security:
  - bearerAuth: []
tags:
  - name: "Video Generation"
    description: "AI video generation endpoints"
paths:
  /v1/videos/generations:
    post:
      tags:
        - "Video Generation"
      summary: "Happy Wan 1.0 Prime Text-to-Video"
      description: |-
        - Generate video from a text prompt, 2-45 seconds or smart duration
        - Media fields are not accepted; use [Happy Wan 1.0 Prime Image-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-prime-image-to-video.md) or [Happy Wan 1.0 Prime Reference-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-prime-reference-video.md) instead
        - Asynchronous processing mode, use the returned task ID to [query status](https://evolink.ai/docs/en/api-manual/task-management/get-task-detail)
        - Generated video links are valid for 7 days, please save them promptly. In rare cases, generated results are delivered via official original links, which may expire in less than 7 days.
        - `seed` is not supported in this generation and is ignored

        ## Billing

        - **Billing formula**: billed duration = output video duration, billed per second
        - **Resolution multiplier**: `480p` = 1x (baseline), `720p` = 2.06x, `1080p` = 4.12x
        - When `duration` is `-1` (smart duration), credits are pre-authorized at the `45`-second cap; once the task succeeds it is settled against the actual output duration and the difference is refunded automatically
        - Turning the audio track on or off, or choosing `mov` instead of `mp4`, **costs the same**
        - **Failed tasks are not billed**, the frozen credits are refunded in full
      operationId: "createHappyWan10PrimetextToVideo"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/VideoGenerationRequest"
            examples:
              basic:
                summary: "Text-to-Video example"
                value:
                  model: "happywan-1.0-prime-text-to-video"
                  prompt: "A kitten runs across a rooftop in the moonlight, city neon flickers, cinematic"
                  duration: 5
                  quality: "720p"
                  aspect_ratio: "16:9"
                  generate_audio: true
      responses:
        '200':
          description: Video generation task created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VideoGenerationResponse'
        '400':
          description: Invalid request parameters
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_parameter
                  message: Invalid request parameters
                  type: invalid_request_error
        '401':
          description: Unauthenticated, invalid or expired token
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: unauthorized
                  message: Invalid or expired token
                  type: authentication_error
        '402':
          description: Insufficient quota, recharge required
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: insufficient_quota
                  message: Insufficient quota. Please top up your account.
                  type: insufficient_quota
        '403':
          description: Access denied
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: model_access_denied
                  message: 'Token does not have access to model: happywan-1.0-prime-text-to-video'
                  type: invalid_request_error
        '429':
          description: Rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: rate_limit_exceeded
                  message: Too many requests, please try again later
                  type: rate_limit_error
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: internal_error
                  message: Internal server error
                  type: api_error
components:
  schemas:
    VideoGenerationRequest:
      type: "object"
      required:
        - "model"
        - "prompt"
      properties:
        model:
          type: "string"
          description: "Model name, fixed to `happywan-1.0-prime-text-to-video`"
          enum:
            - "happywan-1.0-prime-text-to-video"
          example: "happywan-1.0-prime-text-to-video"
          default: "happywan-1.0-prime-text-to-video"
        prompt:
          type: "string"
          description: "Text prompt. Required. Maximum length `25000` characters (anything beyond is truncated automatically) and at most `60000` bytes in UTF-8 — about 20000 Chinese characters; longer prompts are rejected with 400. Refer to inputs as \"Image 1\", \"Video 1\", \"Audio 1\" (1-based, counted independently per type)."
          example: "A kitten runs across a rooftop in the moonlight, city neon flickers, cinematic"
        duration:
          type: "integer"
          oneOf:
            - const: -1
            - minimum: 2
              maximum: 45
          default: 5
          description: "Output duration in seconds: an integer in `[2, 45]`, or `-1` for smart duration (the model picks the length; credits are reserved at the 45-second cap)."
          example: 5
        aspect_ratio:
          type: "string"
          enum:
            - "adaptive"
            - "16:9"
            - "9:16"
            - "1:1"
            - "4:3"
            - "3:4"
            - "21:9"
          default: "adaptive"
          description: "Output aspect ratio. `adaptive` lets the model choose from the input and prompt."
          example: "16:9"
        quality:
          type: "string"
          enum:
            - "480p"
            - "720p"
            - "1080p"
          default: "720p"
          description: "Output resolution. Billing multiplier: `480p` = 1x (baseline), `720p` = 2.06x, `1080p` = 4.12x. Defaults to `720p`."
          example: "720p"
        generate_audio:
          type: "boolean"
          default: true
          description: "Whether the generated video has an audio track. Same price either way."
          example: true
        output_format:
          type: "string"
          enum:
            - "mp4"
            - "mov"
          default: "mp4"
          description: "Container of the generated video. Same price either way."
          example: "mp4"
        callback_url:
          type: "string"
          format: "uri"
          description: "HTTPS callback URL for task completion notification. A 2xx response is considered successful; other status codes trigger retries."
          example: "https://your-domain.com/webhooks/video-task-completed"
    VideoGenerationResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1761313744
        id:
          type: string
          description: Task ID
          example: task-unified-1774857405-abc123
        model:
          type: string
          description: Actual model name used
          example: happywan-1.0-prime-text-to-video
        object:
          type: string
          enum:
            - video.generation.task
          description: Specific task type
        progress:
          type: integer
          description: Task progress percentage (0-100)
          minimum: 0
          maximum: 100
          example: 0
        status:
          type: string
          description: Task status
          enum:
            - pending
            - processing
            - completed
            - failed
          example: pending
        task_info:
          $ref: '#/components/schemas/VideoTaskInfo'
          description: Video task details
        type:
          type: string
          enum:
            - text
            - image
            - audio
            - video
          description: Task output type
          example: video
        usage:
          $ref: '#/components/schemas/VideoUsage'
          description: Usage and billing information
    ErrorResponse:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
              description: Error code identifier
            message:
              type: string
              description: Error description
            type:
              type: string
              description: Error type
    VideoTaskInfo:
      type: object
      properties:
        can_cancel:
          type: boolean
          description: Whether the task can be cancelled. Always `false` for Happy Wan 1.0 (no upstream cancellation).
          example: false
        estimated_time:
          type: integer
          description: Estimated completion time (seconds)
          minimum: 0
          example: 3600
        video_duration:
          type: integer
          description: Video duration (seconds)
          example: 8
    VideoUsage:
      type: object
      description: Usage and billing information
      properties:
        billing_rule:
          type: string
          description: Billing rule
          enum:
            - per_call
            - per_token
            - per_second
          example: per_second
        credits_reserved:
          type: number
          description: Estimated credits consumed
          minimum: 0
          example: 50
        user_group:
          type: string
          description: User group category
          example: default
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        ##All endpoints require Bearer Token authentication##


        **Get API Key:**


        Visit the [API Key Management Page](https://evolink.ai/dashboard/keys)
        to obtain your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````




> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Query Task Status

> Query the status, progress, and result information of asynchronous tasks by task ID



## OpenAPI

````yaml en/api-manual/task-management/get-task-detail.json get /v1/tasks/{task_id}
openapi: 3.1.0
info:
  title: Get Task Details API
  description: >-
    Query the status, progress, and result information of asynchronous tasks by
    task ID
  license:
    name: MIT
  version: 1.0.0
servers:
  - url: https://api.evolink.ai
    description: Production environment
security:
  - bearerAuth: []
tags:
  - name: Task Management
    description: Asynchronous task management related APIs
paths:
  /v1/tasks/{task_id}:
    get:
      tags:
        - Task Management
      summary: Query Task Status
      description: >-
        Query the status, progress, and result information of asynchronous tasks
        by task ID
      operationId: getTaskDetail
      parameters:
        - name: task_id
          in: path
          required: true
          schema:
            type: string
          description: >-
            Task ID, ignore {} when querying, append the id from the async task
            response body at the end of the path
          example: task-unified-1756817821-4x3rx6ny
      responses:
        '200':
          description: Task status details
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/TaskDetailResponse'
        '400':
          description: Request parameter error, format error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_task_id
                  message: Invalid task ID format, must start with 'task-unified-'
                  type: invalid_request_error
                  param: task_id
        '401':
          description: Unauthenticated, token invalid or expired
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: unauthorized
                  message: Authentication required
                  type: authentication_error
        '402':
          description: Insufficient quota, recharge required
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: quota_exceeded
                  message: Insufficient quota. Please top up your account.
                  type: insufficient_quota
        '403':
          description: No permission to access
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: permission_denied
                  message: You don't have permission to access this task
                  type: invalid_request_error
        '404':
          description: Resource does not exist
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: task_not_found
                  message: The requested task could not be found
                  type: invalid_request_error
        '429':
          description: Request rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: rate_limit_exceeded
                  message: Rate limit exceeded
                  type: evo_api_error
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: internal_error
                  message: Failed to retrieve task status
                  type: api_error
components:
  schemas:
    TaskDetailResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1756817821
        id:
          type: string
          description: Task ID
          example: task-unified-1756817821-4x3rx6ny
        model:
          type: string
          description: Model used
          example: happywan-1.0-prime-text-to-video
        object:
          type: string
          description: Task type
          enum:
            - image.generation.task
            - video.generation.task
            - audio.generation.task
          example: image.generation.task
        progress:
          type: integer
          minimum: 0
          maximum: 100
          description: Task progress percentage
          example: 100
        results:
          type: array
          items:
            type: string
            format: uri
          description: Task result list (provided when completed)
          example:
            - http://example.com/image.jpg
        status:
          type: string
          description: Task status
          enum:
            - pending
            - processing
            - completed
            - failed
          example: completed
        error:
          type: object
          nullable: true
          description: >-
            Error information when the task fails (only present when status is
            "failed"). Note: error.code here is a string-type business error
            code, different from HTTP status codes. See the Error Codes
            Reference for the complete list.
          properties:
            code:
              type: string
              description: Business error code (string type)
              example: content_policy_violation
            message:
              type: string
              description: User-friendly error description with troubleshooting tips
              example: |-
                Content policy violation.
                Your request was blocked by safety filters.
            type:
              type: string
              description: Error type identifier, always "task_error"
              example: task_error
        task_info:
          type: object
          description: Task detailed information
          properties:
            can_cancel:
              type: boolean
              description: Whether the task can be cancelled
              example: false
        type:
          type: string
          description: Task type
          enum:
            - image
            - video
            - audio
            - text
          example: image
    ErrorResponse:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
              description: Error code (string type)
              example: invalid_task_id
            message:
              type: string
              description: Error description message
              example: Invalid task ID format
            type:
              type: string
              description: Error type
              example: invalid_request_error
            param:
              type: string
              description: Related parameter name
              example: task_id
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        ##All APIs require Bearer Token authentication##


        **Get API Key:**


        Visit [API Key Management Page](https://evolink.ai/dashboard/keys) to
        get your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````


---

> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Happy Wan 1.0 Prime Image-to-Video

> Animate a first frame (`image_start`), a last frame (`image_end`), or both
- **Last-frame-only is supported**: send `image_end` without `image_start` and the video ends on that frame
- Reference videos and audio are not accepted; use [Happy Wan 1.0 Prime Reference-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-prime-reference-video.md) instead
- Asynchronous processing mode, use the returned task ID to [query status](https://evolink.ai/docs/en/api-manual/task-management/get-task-detail)
- Generated video links are valid for 7 days, please save them promptly. In rare cases, generated results are delivered via official original links, which may expire in less than 7 days.
- `seed` is not supported in this generation and is ignored

## Billing

- **Billing formula**: billed duration = output video duration, billed per second
- Input frames are **not billed**
- **Resolution multiplier**: `480p` = 1x (baseline), `720p` = 2.06x, `1080p` = 4.12x
- When `duration` is `-1` (smart duration), credits are pre-authorized at the `45`-second cap; once the task succeeds it is settled against the actual output duration and the difference is refunded automatically
- Turning the audio track on or off, or choosing `mov` instead of `mp4`, **costs the same**
- **Failed tasks are not billed**, the frozen credits are refunded in full



## OpenAPI

````yaml en/api-manual/video-series/happywan1.0/happywan-1.0-prime-image-to-video.json POST /v1/videos/generations
openapi: "3.1.0"
info:
  title: "Happy Wan 1.0 Prime Image-to-Video API"
  description: "Happy Wan 1.0 Prime image-to-video"
  license:
    name: "MIT"
  version: "1.0.0"
servers:
  - url: "https://api.evolink.ai"
    description: "Production"
security:
  - bearerAuth: []
tags:
  - name: "Video Generation"
    description: "AI video generation endpoints"
paths:
  /v1/videos/generations:
    post:
      tags:
        - "Video Generation"
      summary: "Happy Wan 1.0 Prime Image-to-Video"
      description: |-
        - Animate a first frame (`image_start`), a last frame (`image_end`), or both
        - **Last-frame-only is supported**: send `image_end` without `image_start` and the video ends on that frame
        - Reference videos and audio are not accepted; use [Happy Wan 1.0 Prime Reference-to-Video](https://evolink.ai/api-reference/happy-wan/happywan-1.0-prime-reference-video.md) instead
        - Asynchronous processing mode, use the returned task ID to [query status](https://evolink.ai/docs/en/api-manual/task-management/get-task-detail)
        - Generated video links are valid for 7 days, please save them promptly. In rare cases, generated results are delivered via official original links, which may expire in less than 7 days.
        - `seed` is not supported in this generation and is ignored

        ## Billing

        - **Billing formula**: billed duration = output video duration, billed per second
        - Input frames are **not billed**
        - **Resolution multiplier**: `480p` = 1x (baseline), `720p` = 2.06x, `1080p` = 4.12x
        - When `duration` is `-1` (smart duration), credits are pre-authorized at the `45`-second cap; once the task succeeds it is settled against the actual output duration and the difference is refunded automatically
        - Turning the audio track on or off, or choosing `mov` instead of `mp4`, **costs the same**
        - **Failed tasks are not billed**, the frozen credits are refunded in full
      operationId: "createHappyWan10PrimeimageToVideo"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/VideoGenerationRequest"
            examples:
              basic:
                summary: "Image-to-Video example"
                value:
                  model: "happywan-1.0-prime-image-to-video"
                  prompt: "The camera slowly pushes in as the subject turns towards the light"
                  image_start: "https://example.com/first-frame.jpg"
                  duration: 5
                  quality: "720p"
              last_frame_only:
                summary: "Last frame only"
                value:
                  model: "happywan-1.0-prime-image-to-video"
                  prompt: "The scene settles into this final composition"
                  image_end: "https://example.com/last-frame.jpg"
                  duration: 5
      responses:
        '200':
          description: Video generation task created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VideoGenerationResponse'
        '400':
          description: Invalid request parameters
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_parameter
                  message: Invalid request parameters
                  type: invalid_request_error
        '401':
          description: Unauthenticated, invalid or expired token
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: unauthorized
                  message: Invalid or expired token
                  type: authentication_error
        '402':
          description: Insufficient quota, recharge required
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: insufficient_quota
                  message: Insufficient quota. Please top up your account.
                  type: insufficient_quota
        '403':
          description: Access denied
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: model_access_denied
                  message: 'Token does not have access to model: happywan-1.0-prime-image-to-video'
                  type: invalid_request_error
        '429':
          description: Rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: rate_limit_exceeded
                  message: Too many requests, please try again later
                  type: rate_limit_error
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: internal_error
                  message: Internal server error
                  type: api_error
components:
  schemas:
    VideoGenerationRequest:
      type: "object"
      required:
        - "model"
      anyOf:
        - required: ["image_start"]
        - required: ["image_end"]
        - required: ["image_urls"]
      properties:
        model:
          type: "string"
          description: "Model name, fixed to `happywan-1.0-prime-image-to-video`"
          enum:
            - "happywan-1.0-prime-image-to-video"
          example: "happywan-1.0-prime-image-to-video"
          default: "happywan-1.0-prime-image-to-video"
        prompt:
          type: "string"
          description: "Text prompt. Optional. Maximum length `25000` characters (anything beyond is truncated automatically) and at most `60000` bytes in UTF-8 — about 20000 Chinese characters; longer prompts are rejected with 400. Refer to inputs as \"Image 1\", \"Video 1\", \"Audio 1\" (1-based, counted independently per type)."
          example: "The camera slowly pushes in as the subject turns towards the light"
        image_start:
          type: "string"
          format: "uri"
          description: "First frame image URL. Required unless `image_end` is supplied."
          example: "https://example.com/first-frame.jpg"
        image_end:
          type: "string"
          format: "uri"
          description: "Last frame image URL. Can be used alone (last-frame-only) or with `image_start`."
          example: "https://example.com/last-frame.jpg"
        image_urls:
          type: "array"
          items:
            type: "string"
            format: "uri"
          minItems: 1
          maxItems: 2
          description: "Alternative container: `image_urls[0]` is the first frame and `image_urls[1]` the last frame. At most 2 images in total."
        duration:
          type: "integer"
          oneOf:
            - const: -1
            - minimum: 2
              maximum: 45
          default: 5
          description: "Output duration in seconds: an integer in `[2, 45]`, or `-1` for smart duration (the model picks the length; credits are reserved at the 45-second cap)."
          example: 5
        aspect_ratio:
          type: "string"
          enum:
            - "adaptive"
            - "16:9"
            - "9:16"
            - "1:1"
            - "4:3"
            - "3:4"
            - "21:9"
          default: "adaptive"
          description: "Output aspect ratio. `adaptive` lets the model choose from the input and prompt."
          example: "adaptive"
        quality:
          type: "string"
          enum:
            - "480p"
            - "720p"
            - "1080p"
          default: "720p"
          description: "Output resolution. Billing multiplier: `480p` = 1x (baseline), `720p` = 2.06x, `1080p` = 4.12x. Defaults to `720p`."
          example: "720p"
        generate_audio:
          type: "boolean"
          default: true
          description: "Whether the generated video has an audio track. Same price either way."
          example: true
        output_format:
          type: "string"
          enum:
            - "mp4"
            - "mov"
          default: "mp4"
          description: "Container of the generated video. Same price either way."
          example: "mp4"
        callback_url:
          type: "string"
          format: "uri"
          description: "HTTPS callback URL for task completion notification. A 2xx response is considered successful; other status codes trigger retries."
          example: "https://your-domain.com/webhooks/video-task-completed"
    VideoGenerationResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1761313744
        id:
          type: string
          description: Task ID
          example: task-unified-1774857405-abc123
        model:
          type: string
          description: Actual model name used
          example: happywan-1.0-prime-image-to-video
        object:
          type: string
          enum:
            - video.generation.task
          description: Specific task type
        progress:
          type: integer
          description: Task progress percentage (0-100)
          minimum: 0
          maximum: 100
          example: 0
        status:
          type: string
          description: Task status
          enum:
            - pending
            - processing
            - completed
            - failed
          example: pending
        task_info:
          $ref: '#/components/schemas/VideoTaskInfo'
          description: Video task details
        type:
          type: string
          enum:
            - text
            - image
            - audio
            - video
          description: Task output type
          example: video
        usage:
          $ref: '#/components/schemas/VideoUsage'
          description: Usage and billing information
    ErrorResponse:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
              description: Error code identifier
            message:
              type: string
              description: Error description
            type:
              type: string
              description: Error type
    VideoTaskInfo:
      type: object
      properties:
        can_cancel:
          type: boolean
          description: Whether the task can be cancelled. Always `false` for Happy Wan 1.0 (no upstream cancellation).
          example: false
        estimated_time:
          type: integer
          description: Estimated completion time (seconds)
          minimum: 0
          example: 3600
        video_duration:
          type: integer
          description: Video duration (seconds)
          example: 8
    VideoUsage:
      type: object
      description: Usage and billing information
      properties:
        billing_rule:
          type: string
          description: Billing rule
          enum:
            - per_call
            - per_token
            - per_second
          example: per_second
        credits_reserved:
          type: number
          description: Estimated credits consumed
          minimum: 0
          example: 50
        user_group:
          type: string
          description: User group category
          example: default
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        ##All endpoints require Bearer Token authentication##


        **Get API Key:**


        Visit the [API Key Management Page](https://evolink.ai/dashboard/keys)
        to obtain your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````




> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Query Task Status

> Query the status, progress, and result information of asynchronous tasks by task ID



## OpenAPI

````yaml en/api-manual/task-management/get-task-detail.json get /v1/tasks/{task_id}
openapi: 3.1.0
info:
  title: Get Task Details API
  description: >-
    Query the status, progress, and result information of asynchronous tasks by
    task ID
  license:
    name: MIT
  version: 1.0.0
servers:
  - url: https://api.evolink.ai
    description: Production environment
security:
  - bearerAuth: []
tags:
  - name: Task Management
    description: Asynchronous task management related APIs
paths:
  /v1/tasks/{task_id}:
    get:
      tags:
        - Task Management
      summary: Query Task Status
      description: >-
        Query the status, progress, and result information of asynchronous tasks
        by task ID
      operationId: getTaskDetail
      parameters:
        - name: task_id
          in: path
          required: true
          schema:
            type: string
          description: >-
            Task ID, ignore {} when querying, append the id from the async task
            response body at the end of the path
          example: task-unified-1756817821-4x3rx6ny
      responses:
        '200':
          description: Task status details
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/TaskDetailResponse'
        '400':
          description: Request parameter error, format error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_task_id
                  message: Invalid task ID format, must start with 'task-unified-'
                  type: invalid_request_error
                  param: task_id
        '401':
          description: Unauthenticated, token invalid or expired
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: unauthorized
                  message: Authentication required
                  type: authentication_error
        '402':
          description: Insufficient quota, recharge required
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: quota_exceeded
                  message: Insufficient quota. Please top up your account.
                  type: insufficient_quota
        '403':
          description: No permission to access
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: permission_denied
                  message: You don't have permission to access this task
                  type: invalid_request_error
        '404':
          description: Resource does not exist
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: task_not_found
                  message: The requested task could not be found
                  type: invalid_request_error
        '429':
          description: Request rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: rate_limit_exceeded
                  message: Rate limit exceeded
                  type: evo_api_error
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: internal_error
                  message: Failed to retrieve task status
                  type: api_error
components:
  schemas:
    TaskDetailResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1756817821
        id:
          type: string
          description: Task ID
          example: task-unified-1756817821-4x3rx6ny
        model:
          type: string
          description: Model used
          example: happywan-1.0-prime-image-to-video
        object:
          type: string
          description: Task type
          enum:
            - image.generation.task
            - video.generation.task
            - audio.generation.task
          example: image.generation.task
        progress:
          type: integer
          minimum: 0
          maximum: 100
          description: Task progress percentage
          example: 100
        results:
          type: array
          items:
            type: string
            format: uri
          description: Task result list (provided when completed)
          example:
            - http://example.com/image.jpg
        status:
          type: string
          description: Task status
          enum:
            - pending
            - processing
            - completed
            - failed
          example: completed
        error:
          type: object
          nullable: true
          description: >-
            Error information when the task fails (only present when status is
            "failed"). Note: error.code here is a string-type business error
            code, different from HTTP status codes. See the Error Codes
            Reference for the complete list.
          properties:
            code:
              type: string
              description: Business error code (string type)
              example: content_policy_violation
            message:
              type: string
              description: User-friendly error description with troubleshooting tips
              example: |-
                Content policy violation.
                Your request was blocked by safety filters.
            type:
              type: string
              description: Error type identifier, always "task_error"
              example: task_error
        task_info:
          type: object
          description: Task detailed information
          properties:
            can_cancel:
              type: boolean
              description: Whether the task can be cancelled
              example: false
        type:
          type: string
          description: Task type
          enum:
            - image
            - video
            - audio
            - text
          example: image
    ErrorResponse:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
              description: Error code (string type)
              example: invalid_task_id
            message:
              type: string
              description: Error description message
              example: Invalid task ID format
            type:
              type: string
              description: Error type
              example: invalid_request_error
            param:
              type: string
              description: Related parameter name
              example: task_id
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        ##All APIs require Bearer Token authentication##


        **Get API Key:**


        Visit [API Key Management Page](https://evolink.ai/dashboard/keys) to
        get your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````


---

