> ## Documentation Index
> Fetch the complete documentation index at: https://evolink.ai/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Nanobanana 3 Image Generation

> - Nano Banana 3 (gemini-nano-banana-3) supports text-to-image and image-to-image generation, editing, and combining multiple images. It supports `1K`, `2K`, `4K`, and `8K` output, transparent backgrounds, and editing with a mask.
- Asynchronous processing: use the returned task ID to [query the task](/en/api-manual/task-management/get-task-detail)
- Result links are usually valid for 7 days. Some may expire sooner, so download the files promptly.
- If you ask the model to separate layers or cut out multiple objects, a single request returns multiple images.
- Output images are billed by resolution and the number returned. Input images, including masks, are billed per image. Web and image searches are billed per search. Prompt text, text output, and reasoning are billed by token. See `usage` in the task details for the final charge.



## OpenAPI

````yaml en/api-manual/image-series/nanobanana/nanobanana-3/nanobanana-3-image-generate.json POST /v1/images/generations
openapi: 3.1.0
info:
  title: Nano Banana 3 Image Generation API
  description: >-
    Create image generation tasks using AI models, supporting various models and
    parameter configurations
  license:
    name: MIT
  version: 1.0.0
servers:
  - url: https://api.evolink.ai
    description: Production environment
security:
  - bearerAuth: []
tags:
  - name: Image Generation
    description: AI image generation related APIs
paths:
  /v1/images/generations:
    post:
      tags:
        - Image Generation
      summary: Nano Banana 3 Image Generation API
      description: >-
        - Nano Banana 3 (gemini-nano-banana-3) supports text-to-image and
        image-to-image generation, editing, and combining multiple images. It
        supports `1K`, `2K`, `4K`, and `8K` output, transparent backgrounds, and
        editing with a mask.

        - Asynchronous processing: use the returned task ID to [query the
        task](/en/api-manual/task-management/get-task-detail)

        - Result links are usually valid for 7 days. Some may expire sooner, so
        download the files promptly.

        - If you ask the model to separate layers or cut out multiple objects, a
        single request returns multiple images.

        - Output images are billed by resolution and the number returned. Input
        images, including masks, are billed per image. Web and image searches
        are billed per search. Prompt text, text output, and reasoning are
        billed by token. See `usage` in the task details for the final charge.
      operationId: createImageGenerationNanoBanana3
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ImageGenerationRequest'
            examples:
              text_to_image:
                summary: Text to Image
                value:
                  model: gemini-nano-banana-3
                  prompt: A cat playing on the grass
                  size: '16:9'
                  quality: 2K
              image_edit:
                summary: Image to Image / Image Editing
                value:
                  model: gemini-nano-banana-3
                  prompt: >-
                    Replace the cat in the image with a Shiba Inu, keeping the
                    background and lighting unchanged
                  quality: 2K
                  image_urls:
                    - https://example.com/image1.png
              web_search:
                summary: Generate with Web Search
                value:
                  model: gemini-nano-banana-3
                  prompt: >-
                    A weather infographic for Tokyo this weekend, in a flat
                    style with clear, readable text
                  size: '16:9'
                  quality: 2K
                  model_params:
                    web_search: true
              transparent_background:
                summary: Transparent background
                value:
                  model: gemini-nano-banana-3
                  prompt: >-
                    A sticker of a cartoon banana mascot with a white outline.
                    Show the whole character on a transparent background.
                  size: '1:1'
                  quality: 2K
                  background: transparent
              mask_edit:
                summary: Edit with a mask
                value:
                  model: gemini-nano-banana-3
                  prompt: >-
                    Replace the contents of the white area of the mask with a
                    blue ceramic coffee mug. Leave the rest of the image
                    unchanged.
                  quality: 2K
                  image_urls:
                    - https://example.com/base.png
                  mask_url: https://example.com/mask.png
      responses:
        '200':
          description: Image generation task created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ImageGenerationResponse'
        '400':
          description: Invalid request parameters
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                error:
                  code: invalid_request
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
                  message: 'Token does not have access to model: gemini-nano-banana-3'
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
    ImageGenerationRequest:
      type: object
      required:
        - model
        - prompt
      properties:
        model:
          type: string
          description: Image generation model. Use `gemini-nano-banana-3`.
          example: gemini-nano-banana-3
          enum:
            - gemini-nano-banana-3
          default: gemini-nano-banana-3
        prompt:
          type: string
          description: >-
            Prompt describing the image to generate or how to edit an input
            image, up to `4000` tokens
          example: A cat playing on the grass
        size:
          type: string
          description: Aspect ratio of the generated image, default is `auto`
          enum:
            - auto
            - '1:1'
            - '1:4'
            - '4:1'
            - '1:8'
            - '8:1'
            - '2:3'
            - '3:2'
            - '3:4'
            - '4:3'
            - '4:5'
            - '5:4'
            - '9:16'
            - '16:9'
            - '21:9'
          default: auto
        quality:
          type: string
          description: >-
            Output resolution. Defaults to `2K`. At `8K` with a `1:1` aspect
            ratio, the output is `8192×8192` pixels.
          enum:
            - 1K
            - 2K
            - 4K
            - 8K
          default: 2K
        background:
          type: string
          description: >-
            Output image background. Defaults to `auto`.


            - `auto` selects a transparent or opaque background based on the
            prompt and the input image’s alpha channel.

            - `transparent` returns a PNG with a transparent background and an
            alpha channel.

            - `opaque` produces an opaque background even when the input has an
            alpha channel.
          enum:
            - auto
            - transparent
            - opaque
          default: auto
          example: transparent
        image_urls:
          type: array
          description: >-
            List of reference image URLs for image to image generation, image
            editing, and multi-image composition


            **Note:**

            - Up to `14` input images per request

            - Image size: no more than `20MB`

            - Supported file formats: `.jpeg`, `.jpg`, `.png`, `.webp`

            - Image URLs must be directly accessible by the server or trigger a
            direct image download when accessed (such URLs typically end in an
            image extension such as `.png` or `.jpg`)

            - Input images are billed per image
          items:
            type: string
            format: uri
          maxItems: 14
          example:
            - https://example.com/image1.png
            - https://example.com/image2.png
        mask_url:
          type: string
          format: uri
          description: >-
            URL of the mask for editing. White areas are edited according to the
            prompt. Black areas stay unchanged.


            **Note:**

            - Include `image_urls` and put the image to edit first.

            - Use a black-and-white PNG with the same dimensions as the image to
            edit.

            - The mask counts as one input image. You can submit up to `14`
            images in total, including the mask and all images in `image_urls`.
            Each is billed per image.
          example: https://example.com/mask.png
        model_params:
          type: object
          description: Model extension parameters
          properties:
            web_search:
              type: boolean
              description: >-
                Whether to enable web search, default is `false`. When enabled,
                the model searches for the latest information on the web before
                generating the image


                **Note:**

                - Billed by the actual number of searches performed by the
                model. A single request may involve multiple searches
              default: false
              example: true
            image_search:
              type: boolean
              description: >-
                Whether to enable image search, default is `false`. When
                enabled, the model retrieves images from the web as visual
                references before generating the image


                **Note:**

                - Billed by the actual number of searches performed by the
                model. A single request may involve multiple searches
              default: false
              example: true
            thinking_level:
              type: string
              description: >-
                Reasoning level controlling how deeply the model reasons before
                generating an image, default is `auto`


                - `auto`: leave unspecified and let the model decide

                - `min`: minimal reasoning, fastest generation

                - `medium`: balanced reasoning

                - `high`: deep reasoning


                **Note:**

                - Reasoning tokens are billed as text output
              enum:
                - auto
                - min
                - medium
                - high
              default: auto
              example: medium
        callback_url:
          type: string
          description: >-
            HTTPS callback address after task completion


            **Callback Timing:**

            - Triggered when task is completed, failed, or cancelled


            **Security Restrictions:**

            - Only HTTPS protocol is supported

            - Callback URLs cannot use loopback or private IP addresses (such as
            127.0.0.1, 10.x.x.x, 172.16–31.x.x, or 192.168.x.x).

            - URL length must not exceed `2048` characters


            **Callback Mechanism:**

            - Timeout: `10` seconds

            - Maximum `3` retries on failure (retries after `1` second/`2`
            seconds/`4` seconds)

            - Callback response body format is consistent with the task query
            API response format

            - Callback address returning 2xx status code is considered
            successful, other status codes will trigger retry
          format: uri
          example: https://your-domain.com/webhooks/image-task-completed
      dependentSchemas:
        mask_url:
          required:
            - image_urls
          properties:
            image_urls:
              type: array
              minItems: 1
              maxItems: 13
    ImageGenerationResponse:
      type: object
      properties:
        created:
          type: integer
          description: Task creation timestamp
          example: 1757165031
        id:
          type: string
          description: Task ID
          example: task-unified-1757165031-uyujaw3d
        model:
          type: string
          description: Actual model name used
          example: gemini-nano-banana-3
        object:
          type: string
          enum:
            - image.generation.task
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
            - processing
            - completed
            - failed
          example: processing
        task_info:
          $ref: '#/components/schemas/TaskInfo'
          description: Asynchronous task information
        type:
          type: string
          enum:
            - text
            - image
            - audio
            - video
          description: Task output type
          example: image
        usage:
          $ref: '#/components/schemas/Usage'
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
    TaskInfo:
      type: object
      properties:
        can_cancel:
          type: boolean
          description: Whether the task can be cancelled
          example: true
        estimated_time:
          type: integer
          description: Estimated completion time (seconds)
          minimum: 0
          example: 45
    Usage:
      type: object
      description: Usage and billing information
      properties:
        billing_rule:
          type: string
          description: Billing rule
          enum:
            - per_call
            - per_image
            - per_token
            - per_second
          example: per_image
        credits_reserved:
          type: number
          description: Estimated credits consumed
          minimum: 0
          example: 3.0845
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        **All APIs require Bearer Token authentication**


        **Get API Key:**


        Visit [API Key Management Page](https://evolink.ai/dashboard/keys) to
        get your API Key


        **Add to request header:**

        ```

        Authorization: Bearer YOUR_API_KEY

        ```

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
---

## PortretPro notes (added 2026-12-09)

- Our id: `evolink--gemini-nano-banana-3` (strict: `strict--evolink--gemini-nano-banana-3`). `EvolinkService.ExecuteImageGeneration`
  sends `model`, `prompt`, `size` (= AspectRatio, default 3:4), `quality` (= Resolution, default 1K) and `image_urls`
  (= reference URLs) - the fields this model takes, so no code change was needed. Not wired: `mask_url` (only sent for
  gpt-image-2.5/2.6), `background`, `model_params` (`thinking_level`, `web_search`, `image_search`) - pass them through a
  prompt node's `providerParams.evolink` if needed.
- New against nano-banana-2.1: `8K` output, `mask_url` editing, `background: transparent`, up to 14 input images, links
  valid ~7 days (2.1: 24 h).
- Price (evolink.ai/nano-banana-3, checked 2026-12-09, per output image): 1K $0.031 · 2K $0.046 · 4K $0.103 · 8K $0.307;
  input image or mask $0.0016 each; web / image search $0.013 per query; text in $0.0014 / 1K tokens, text out and
  thinking $0.0068 / 1K tokens. Failed tasks are not charged.
- Upscale is a separate model id: `gemini-nano-banana-3-upscale` (2K / 4K / 8K, no prompt).
- First use: `/ochki-po-forme-litsa/` hero try-ons (2026-12-09).
