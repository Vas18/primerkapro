# GPT Image 2.6 (Poyo) - Sunburst, Flare and the fixed-price endpoint

Our notes first, the provider's pages below (saved 2026-12-04).

Sources:
- https://docs.poyo.ai/api-manual/image-series/gpt-image-2-6-sunburst.md (the Flare page is the same text with `gpt-image-2.6-flare`)
- https://docs.poyo.ai/api-manual/image-series/gpt-image-2-6-fixed.md
- https://poyo.ai/pricing (price)

Compared across providers in `../gpt-image-2.6--providers-compared.md`.

## Price (2026-12-04) - the same as GPT Image 2.5 on Poyo

Token route, `gpt-image-2.6-sunburst` and `gpt-image-2.6-flare` (same rates, 20% under the official price):
- text input $4.00, image input $6.40, image output $24.00 per 1M tokens.

Fixed route, `gpt-image-2.6-fixed` (per image, no `quality` field):
- 1K $0.0085 (1.7 credits), 2K $0.030 (6 credits), 4K $0.040 (8 credits). "Reference images are free."

## Call

`POST https://api.poyo.ai/api/generate/submit`, fields inside `input`; result through
`GET https://api.poyo.ai/api/generate/status/{task_id}` -> `data.files[0].file_url`.

Against `gpt-2.5.md` in this folder:
- `quality` default is now `high` (2.5: `low`) - send it explicitly, it drives the bill.
- New: `output_format: "gif"` (9 frames, 512x512, text-to-image only, billed at the 2K tier), `output_compression`
  (0-100, jpeg/webp only), `moderation` (`auto` | `low`), `complexity` (`low` | `medium` | `high`, default `high`,
  no price change).
- Editing without `size` follows the first reference image's ratio.
- `gpt-image-2.6-fixed`: `version` (`flare` default | `sunburst`), `resolution`, `size`, `image_urls` (up to 16).
  No `quality`, no mask, no GIF/SVG.

---

<!-- ===== docs.poyo.ai: gpt-image-2-6-sunburst.md ===== -->

> ## Documentation Index
> Fetch the complete documentation index at: https://docs.poyo.ai/llms.txt
> Use this file to discover all available pages before exploring further.

# GPT Image 2.6 Sunburst

> The GPT Image 2.6 Sunburst API generates one image from a prompt or edits up to 16 reference images. Use it for detailed visual work and precision-focused editing, with masks, transparent backgrounds, and 1K to 4K output.

> [!TIP]
>
> 1. After submission, a `task_id` will be returned. If you provided a `callback_url`, when the task status becomes `finished` or `failed`, a POST request will be sent to the `callback_url`.
> 2. Regardless of whether `callback_url` is provided, you can retrieve the result through the unified [Query Task Status](https://docs.poyo.ai/api-manual/task-management/status.md) endpoint.

Use `gpt-image-2.6-sunburst` to generate one image from a prompt or edit up to 16 reference images. A non-empty `image_urls` array selects editing automatically; omit it or pass an empty array for text-to-image generation.

## Models

* **gpt-image-2.6-sunburst** — GPT Image 2.6 Sunburst

## Required parameters

* `prompt` is required and supports up to 32,000 characters.

## Optional parameters

* `quality`: `low`, `medium`, `high` (default), `xhigh`, or `max`.
* `background`: `auto` (default), `transparent`, or `opaque`.
* `output_format`: `png` (default), `jpeg`, `webp`, or `gif`. Transparent backgrounds require PNG or WebP.
* `gif` returns an animated GIF: 9 frames, 512x512 each, 200 ms per frame, looping. GIF is text-to-image only: omit `size` or use `1:1`, keep `resolution` at `1K` and `background` at `auto`; other combinations return a 400 error. GIF is billed at the `2K` price tier for the selected `quality`.
* `output_compression`: integer from `0` to `100`. Only allowed when `output_format` is `jpeg` or `webp`; any other format returns a 400 error.
* `mask_url`: optional HTTP(S) mask image URL identifying the area to edit; requires non-empty `image_urls`.
* `moderation`: `auto` (default) or `low`. Controls content moderation strictness; `low` is less restrictive.
* `complexity`: `low`, `medium`, or `high` (default). Controls the model's planning effort and does not change the price.
* Reference images must use HTTP(S) URLs. Each request produces one output image.

## Size

* `size` defaults to `1:1` for text-to-image. When editing without `size`, the output follows the first reference image's aspect ratio, using the closest supported ratio at the selected `resolution`. Supported ratios: `1:1`, `2:3`, `3:2`, `4:3`, `3:4`, `4:5`, `5:4`, `16:9`, `9:16`, `21:9`.
* `resolution` supports `1K` (default), `2K`, and `4K`. An omitted size uses a square at the selected tier for text-to-image, or the first reference image's closest ratio when editing.
* Explicit `size=auto` lets the model determine the image size (about 1.5 megapixels). It works with any `resolution` and is billed at the `1K` tier.
* For aspect ratios, actual pixel dimensions may vary by model and generation. Inspect the returned image for exact dimensions; use a custom size when exact pixels are required.
* Custom `WIDTHxHEIGHT` sizes work with any `resolution`. Both dimensions must be divisible by 16, the longest edge must not exceed 3840, the aspect ratio must not exceed 3:1, and total pixels must be between 655,360 and 8,294,400. The billing tier follows total pixels (up to 1,572,864 is `1K`, up to 4,194,304 is `2K`, larger is `4K`), or the selected `resolution` if it is higher.

## Examples

### Text To Image

```json theme={"dark"}
{
  "model": "gpt-image-2.6-sunburst",
  "input": {
    "prompt": "A premium product photo of a silver espresso machine in a bright studio",
    "size": "16:9",
    "resolution": "2K",
    "quality": "medium"
  }
}
```

### Image Edit

```json theme={"dark"}
{
  "model": "gpt-image-2.6-sunburst",
  "input": {
    "prompt": "Keep the product and replace the background with a warm modern studio",
    "image_urls": [
      "https://example.com/product.png"
    ],
    "size": "1:1",
    "quality": "high"
  }
}
```

### Mask Edit

```json theme={"dark"}
{
  "model": "gpt-image-2.6-sunburst",
  "input": {
    "prompt": "Replace only the masked area with a small vase of flowers",
    "image_urls": [
      "https://example.com/room.png"
    ],
    "mask_url": "https://example.com/mask.png",
    "size": "auto"
  }
}
```

### Transparent Background

```json theme={"dark"}
{
  "model": "gpt-image-2.6-sunburst",
  "input": {
    "prompt": "A clean cutout of a small silver robot",
    "background": "transparent",
    "output_format": "webp",
    "size": "1:1",
    "resolution": "4K",
    "quality": "xhigh"
  }
}
```

### Compressed JPEG

```json theme={"dark"}
{
  "model": "gpt-image-2.6-sunburst",
  "input": {
    "prompt": "A sunlit street market with colorful fruit stands",
    "size": "3:2",
    "resolution": "2K",
    "output_format": "jpeg",
    "output_compression": 80
  }
}
```

### Animated GIF

```json theme={"dark"}
{
  "model": "gpt-image-2.6-sunburst",
  "input": {
    "prompt": "A cute tiny robot waving hello",
    "output_format": "gif",
    "quality": "low"
  }
}
```


## OpenAPI

````yaml api-manual/image-series/gpt-image-2-6-sunburst.json POST /api/generate/submit
openapi: 3.0.0
info:
  title: PoYo AI - GPT Image 2.6 Sunburst API
  description: >-
    The GPT Image 2.6 Sunburst API generates one image from a prompt or edits up
    to 16 reference images. Use it for detailed visual work and
    precision-focused editing, with masks, transparent backgrounds, and 1K to 4K
    output.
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
        - GPT Image 2.6 Sunburst
      summary: Submit GPT Image 2.6 Sunburst Task
      description: >-
        GPT Image 2.6 Sunburst single-image generation and reference-image
        editing with background, format, and mask controls.
      operationId: submitGPTImage26SunburstTask
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/SubmitRequest'
            examples:
              text-to-image:
                summary: Text To Image
                value:
                  model: gpt-image-2.6-sunburst
                  input:
                    prompt: >-
                      A premium product photo of a silver espresso machine in a
                      bright studio
                    size: '16:9'
                    resolution: 2K
                    quality: medium
              image-edit:
                summary: Image Edit
                value:
                  model: gpt-image-2.6-sunburst
                  input:
                    prompt: >-
                      Keep the product and replace the background with a warm
                      modern studio
                    image_urls:
                      - https://example.com/product.png
                    size: '1:1'
                    quality: high
              mask-edit:
                summary: Mask Edit
                value:
                  model: gpt-image-2.6-sunburst
                  input:
                    prompt: Replace only the masked area with a small vase of flowers
                    image_urls:
                      - https://example.com/room.png
                    mask_url: https://example.com/mask.png
                    size: auto
              transparent-background:
                summary: Transparent Background
                value:
                  model: gpt-image-2.6-sunburst
                  input:
                    prompt: A clean cutout of a small silver robot
                    background: transparent
                    output_format: webp
                    size: '1:1'
                    resolution: 4K
                    quality: xhigh
              compressed-jpeg:
                summary: Compressed JPEG
                value:
                  model: gpt-image-2.6-sunburst
                  input:
                    prompt: A sunlit street market with colorful fruit stands
                    size: '3:2'
                    resolution: 2K
                    output_format: jpeg
                    output_compression: 80
              animated-gif:
                summary: Animated GIF
                value:
                  model: gpt-image-2.6-sunburst
                  input:
                    prompt: A cute tiny robot waving hello
                    output_format: gif
                    quality: low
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
            - gpt-image-2.6-sunburst
          description: GPT Image 2.6 Sunburst model identifier.
        callback_url:
          type: string
          format: uri
          description: Optional webhook URL for task completion or failure.
        input:
          type: object
          additionalProperties: false
          required:
            - prompt
          description: >-
            Generate one image, or edit reference images when image_urls is
            non-empty.
          properties:
            prompt:
              type: string
              minLength: 1
              maxLength: 32000
              description: >-
                Prompt describing the image or the requested edit. Must contain
                non-whitespace text.
            image_urls:
              type: array
              maxItems: 16
              items:
                type: string
                format: uri
              description: >-
                Optional reference image URLs. A non-empty array selects
                editing; an omitted or empty array selects text-to-image
                generation. Must be a publicly accessible HTTP or HTTPS URL.
            size:
              type: string
              default: '1:1'
              description: >-
                Aspect ratio or custom WIDTHxHEIGHT. Supported values: auto,
                1:1, 2:3, 3:2, 4:3, 3:4, 4:5, 5:4, 16:9, 9:16, 21:9, or
                WIDTHxHEIGHT. Defaults to 1:1 for text-to-image; when editing
                without size, the output follows the first reference image's
                aspect ratio (closest supported ratio at the selected
                resolution). auto lets the model choose the size at any
                resolution and is billed at 1K. Custom sizes work at any
                resolution and need dimensions divisible by 16, max edge 3840,
                aspect ratio at most 3:1, and total pixels 655360–8294400; they
                are billed at the tier matching total pixels (up to 1572864 is
                1K, up to 4194304 is 2K, larger is 4K), or the selected
                resolution if it is higher.
              example: '1:1'
            resolution:
              type: string
              enum:
                - 1K
                - 2K
                - 4K
              default: 1K
              description: >-
                Output resolution tier. For aspect ratios, actual pixel
                dimensions may vary by model and generation; inspect the
                returned image for exact dimensions. Custom WIDTHxHEIGHT
                specifies exact dimensions.
            quality:
              type: string
              enum:
                - low
                - medium
                - high
                - xhigh
                - max
              default: high
              description: Output quality level.
            background:
              type: string
              enum:
                - auto
                - transparent
                - opaque
              default: auto
              description: Background mode. transparent requires png or webp output.
            output_format:
              type: string
              enum:
                - png
                - jpeg
                - webp
              default: png
              description: Output image format.
            output_compression:
              type: integer
              minimum: 0
              maximum: 100
              description: >-
                Compression level for the output image, from 0 to 100. Only
                allowed when output_format is jpeg or webp; any other format
                returns 400. When omitted, the upstream default applies.
            mask_url:
              type: string
              format: uri
              description: >-
                Optional mask image URL identifying the area to edit. Requires
                non-empty image_urls. Must be a publicly accessible HTTP or
                HTTPS URL.
            moderation:
              type: string
              enum:
                - auto
                - low
              default: auto
              description: >-
                Content moderation strictness. low applies less restrictive
                filtering.
            complexity:
              type: string
              enum:
                - low
                - medium
                - high
              default: high
              description: >-
                Planning effort the model spends before generating. Does not
                change the price.
    SubmitResponse:
      type: object
      required:
        - code
        - data
      properties:
        code:
          type: integer
          example: 200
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
        data:
          type: object
          required:
            - task_id
            - status
            - created_time
          properties:
            task_id:
              type: string
              example: task-unified-1786751400-abcd1234
              description: Unique task identifier for status tracking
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


                - `not_started`: Queued, waiting to be processed

                - `running`: Being generated

                - `finished`: Completed; results are in `files` or `output`

                - `failed`: Failed; details are in `error_message`
            created_time:
              type: string
              format: date-time
              example: '2026-09-09T10:30:00'
              description: ISO 8601 timestamp when the task was created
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
<!-- ===== docs.poyo.ai: gpt-image-2-6-fixed.md ===== -->

> ## Documentation Index
> Fetch the complete documentation index at: https://docs.poyo.ai/llms.txt
> Use this file to discover all available pages before exploring further.

# GPT Image 2.6 Fixed

> Generate or edit images with GPT Image 2.6 Flare or Sunburst at a fixed per-image price by resolution.

> [!TIP]
>
> 1. After submission, a `task_id` will be returned. If you provided a `callback_url`, when the task status becomes `finished` or `failed`, a POST request will be sent to the `callback_url`.
> 2. Regardless of whether `callback_url` is provided, you can retrieve the response result through the unified [Query Task Status](https://docs.poyo.ai/api-manual/task-management/status.md) endpoint.

GPT Image 2.6 Fixed runs GPT Image 2.6 Flare or Sunburst with per-image pricing based on `resolution`, instead of token-based pricing. Choose the variant with `version`: Flare is tuned for speed, and Sunburst for more detailed visuals and more precise, consistent edits. Add reference images to edit or guide the output.

## Models

* **gpt-image-2.6-fixed** — GPT Image 2.6 Flare or Sunburst with per-image pricing

## Required parameters

* `prompt` (string): Image description, 1–32000 characters.

## Optional parameters

* `version` (string): `flare` or `sunburst`. Default is `flare`.
* `resolution` (string): `1K`, `2K`, or `4K`. Default is `1K`.
* `size` (string): `auto`, `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3`, `5:4`, `4:5`, or `21:9`. Default is `1:1`.
* `image_urls` (array of strings): Up to 16 reference image URLs.

## Output

A finished task returns the generated image in `files` with `file_type: image`.

## Examples

* **Text to image with Flare at 2K** — sets `prompt`, `version`, `resolution`, `size`.
* **Edit with a reference image using Sunburst** — sets `prompt`, `version`, `image_urls`.

## Notes

* `n` and `num_images` are not supported. Each task returns one image.
* `image_urls` must be an array, even for one image.
* Output is a raster image. Complexity control, SVG output, animated GIF output, and markup-guided edits are not available on this endpoint.


## OpenAPI

````yaml api-manual/image-series/gpt-image-2-6-fixed.json POST /api/generate/submit
openapi: 3.0.0
info:
  title: GPT Image 2.6 Fixed
  description: GPT Image 2.6 Flare or Sunburst with per-image pricing.
  version: 1.0.0
servers:
  - url: https://api.poyo.ai
security:
  - BearerAuth: []
paths:
  /api/generate/submit:
    post:
      summary: Submit a GPT Image 2.6 Fixed task
      operationId: submit_gpt_image_2_6_fixed
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/SubmitRequest'
            examples:
              text:
                summary: Text to image with Flare
                value:
                  model: gpt-image-2.6-fixed
                  input:
                    prompt: A paper-cut illustration of a city at sunrise
                    version: flare
                    size: '16:9'
              edit:
                summary: Edit with a reference image using Sunburst
                value:
                  model: gpt-image-2.6-fixed
                  input:
                    prompt: Turn this product photo into a clean studio shot on white
                    version: sunburst
                    image_urls:
                      - https://example.com/product.jpg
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
      additionalProperties: false
      required:
        - model
        - input
      properties:
        model:
          type: string
          enum:
            - gpt-image-2.6-fixed
          description: Public model identifier.
        callback_url:
          type: string
          format: uri
          description: Optional webhook URL for task completion or failure notifications.
        input:
          type: object
          additionalProperties: false
          required:
            - prompt
          properties:
            prompt:
              type: string
              minLength: 1
              maxLength: 32000
              description: Text description of the image. Must contain non-whitespace text.
            version:
              type: string
              enum:
                - flare
                - sunburst
              default: flare
              description: Model variant.
            size:
              type: string
              enum:
                - auto
                - '1:1'
                - '16:9'
                - '9:16'
                - '4:3'
                - '3:4'
                - '3:2'
                - '2:3'
                - '5:4'
                - '4:5'
                - '21:9'
              default: '1:1'
              description: Aspect ratio. Custom pixel sizes are not accepted.
            image_urls:
              type: array
              items:
                type: string
                format: uri
              maxItems: 16
              description: >-
                Optional reference images, up to 16. Each item must be a
                publicly accessible HTTP or HTTPS URL.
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
        data:
          type: object
          required:
            - task_id
            - status
            - created_time
          properties:
            task_id:
              type: string
              example: task-unified-1793176000-example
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


                - `not_started`: Queued, waiting to be processed

                - `running`: Being generated

                - `finished`: Completed; results are in `files` or `output`

                - `failed`: Failed; details are in `error_message`
            created_time:
              type: string
              format: date-time
              example: '2026-10-28T10:30:00'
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
              example: validation_error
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