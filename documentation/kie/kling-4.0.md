# Reference To Video API Documentation

> Generate content using the Reference To Video model

## Overview

This document describes how to use the Reference To Video model for content generation. The process consists of two steps:
1. Create a generation task
2. Query task status and results

## Authentication

All API requests require a Bearer Token in the request header:

```
Authorization: Bearer YOUR_API_KEY
```

Get API Key:
1. Visit [API Key Management Page](https://kie.ai/api-key) to get your API Key
2. Add to request header: `Authorization: Bearer YOUR_API_KEY`

---

## 1. Create Generation Task

### API Information
- **URL**: `POST https://api.kie.ai/api/v1/jobs/createTask`
- **Content-Type**: `application/json`

### Request Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| model | string | Yes | Model name, format: `kling-4.0/reference-to-video` |
| input | object | Yes | Input parameters object |
| callBackUrl | string | No | Callback URL for task completion notifications. If provided, the system will send POST requests to this URL when the task completes (success or fail). If not provided, no callback notifications will be sent. Example: `"https://your-domain.com/api/callback"` |

### Model Parameter

The `model` parameter specifies which AI model to use for content generation.

| Property | Value | Description |
|----------|-------|-------------|
| **Format** | `kling-4.0/reference-to-video` | The exact model identifier for this API |
| **Type** | string | Must be passed as a string value |
| **Required** | Yes | This parameter is mandatory for all requests |

> **Note**: The model parameter must match exactly as shown above. Different models have different capabilities and parameter requirements.

### Callback URL Parameter

The `callBackUrl` parameter allows you to receive automatic notifications when your task completes.

| Property | Value | Description |
|----------|-------|-------------|
| **Purpose** | Task completion notification | Receive real-time updates when your task finishes |
| **Method** | POST request | The system sends POST requests to your callback URL |
| **Timing** | When task completes | Notifications sent for both success and failure states |
| **Content** | Query Task API response | Callback content structure is identical to the Query Task API response |
| **Parameters** | Complete request data | The `param` field contains the complete Create Task request parameters, not just the input section |
| **Optional** | Yes | If not provided, no callback notifications will be sent |

**Important Notes:**
- The callback content structure is identical to the Query Task API response
- The `param` field contains the complete Create Task request parameters, not just the input section  
- If `callBackUrl` is not provided, no callback notifications will be sent

### input Object Parameters

#### prompt
- **Type**: `string`
- **Required**: Yes
- **Description**: Video description
- **Max Length**: 8000 characters
- **Default Value**: `"Use @video_1 as the reference for camera movements and shot pacing. Replace the Element with the car from @image_1 and the background with @image_2."`

#### image_urls
- **Type**: `array`
- **Required**: No
- **Description**: Please provide the URL of the uploaded file, Drag and drop or click to upload your image
- **Max File Size**: 10MB
- **Accepted File Types**: image/jpeg, image/png, image/webp
- **Multiple Files**: Yes
- **Default Value**: `["https://static.aiquickdraw.com/tools/example/1792659978075_yxBNy9zt.png","https://static.aiquickdraw.com/tools/example/1792659991363_vllrONfJ.png"]`

#### video_urls
- **Type**: `array`
- **Required**: No
- **Description**: Please provide the URL of the uploaded file, Up to 5 clips, 2–30 s each, 30 s combined (including video elements)
- **Max File Size**: 10MB
- **Accepted File Types**: video/mp4, video/quicktime, video/x-matroska, video/x-msvideo, video/webm
- **Multiple Files**: Yes
- **Default Value**: `["https://static.aiquickdraw.com/tools/example/1792659944317_3EPxyfBM.mp4"]`

#### keep_original_sound
- **Type**: `boolean`
- **Required**: No
- **Description**: Do you want to keep the original sound of the reference video?
- **Default Value**: `false`

#### duration
- **Type**: `number`
- **Required**: No
- **Description**: Output video duration
- **Range**: 3 - 30 (step: 1)
- **Default Value**: `5`

#### resolution
- **Type**: `string`
- **Required**: No
- **Description**: 
- **Options**:
  - `720p`: 720P
  - `1080p`: 1080P
- **Default Value**: `"720p"`

#### aspect_ratio
- **Type**: `string`
- **Required**: No
- **Description**: Please select an option
- **Options**:
  - `auto`: Auto
  - `16:9`: 16:9
  - `9:16`: 9:16
  - `1:1`: 1:1
  - `21:9`: 21:9
- **Default Value**: `"auto"`

#### elements
- **Type**: `array`
- **Required**: No
- **Description**: (complex structure — see the Run with API example for the exact shape)

#### voices
- **Type**: `array`
- **Required**: No
- **Description**: Sound reference (complex structure — see the Run with API example for the exact shape)

### Request Example

```json
{
  "model": "kling-4.0/reference-to-video",
  "input": {
    "prompt": "Use @video_1 as the reference for camera movements and shot pacing. Replace the Element with the car from @image_1 and the background with @image_2.",
    "image_urls": ["https://static.aiquickdraw.com/tools/example/1792659978075_yxBNy9zt.png","https://static.aiquickdraw.com/tools/example/1792659991363_vllrONfJ.png"],
    "video_urls": ["https://static.aiquickdraw.com/tools/example/1792659944317_3EPxyfBM.mp4"],
    "keep_original_sound": false,
    "duration": 5,
    "resolution": "720p",
    "aspect_ratio": "auto"
  }
}
```
### Response Example

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "taskId": "281e5b0*********************f39b9"
  }
}
```

### Response Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| code | integer | Response status code, 200 indicates success |
| msg | string | Response message |
| data.taskId | string | Task ID for querying task status |

---

## 2. Query Task Status

### API Information
- **URL**: `GET https://api.kie.ai/api/v1/jobs/recordInfo`
- **Parameter**: `taskId` (passed via URL parameter)

### Request Example
```
GET https://api.kie.ai/api/v1/jobs/recordInfo?taskId=281e5b0*********************f39b9
```

### Response Example

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "taskId": "281e5b0*********************f39b9",
    "model": "kling-4.0/reference-to-video",
    "state": "waiting",
    "param": "{\"model\":\"kling-4.0/reference-to-video\",\"input\":{\"prompt\":\"Use @video_1 as the reference for camera movements and shot pacing. Replace the Element with the car from @image_1 and the background with @image_2.\",\"image_urls\":[\"https://static.aiquickdraw.com/tools/example/1792659978075_yxBNy9zt.png\",\"https://static.aiquickdraw.com/tools/example/1792659991363_vllrONfJ.png\"],\"video_urls\":[\"https://static.aiquickdraw.com/tools/example/1792659944317_3EPxyfBM.mp4\"],\"keep_original_sound\":false,\"duration\":5,\"resolution\":\"720p\",\"aspect_ratio\":\"auto\"}}",
    "resultJson": "{\"resultUrls\":[\"https://static.aiquickdraw.com/tools/example/1792660051241_z3paEobs.mp4\"]}",
    "failCode": null,
    "failMsg": null,
    "costTime": null,
    "completeTime": null,
    "createTime": 1757584164490
  }
}
```

### Response Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| code | integer | Response status code, 200 indicates success |
| msg | string | Response message |
| data.taskId | string | Task ID |
| data.model | string | Model name used |
| data.state | string | Task status: `waiting`(waiting),  `success`(success), `fail`(fail) |
| data.param | string | Task parameters (JSON string) |
| data.resultJson | string | Task result (JSON string, available when task is success). Structure depends on outputMediaType: `{resultUrls: []}` for image/media/video, `{resultObject: {}}` for text |
| data.failCode | string | Failure code (available when task fails) |
| data.failMsg | string | Failure message (available when task fails) |
| data.costTime | integer | Task duration in milliseconds (available when task is success) |
| data.completeTime | integer | Completion timestamp (available when task is success) |
| data.createTime | integer | Creation timestamp |

---

## Usage Flow

1. **Create Task**: Call `POST https://api.kie.ai/api/v1/jobs/createTask` to create a generation task
2. **Get Task ID**: Extract `taskId` from the response
3. **Wait for Results**: 
   - If you provided a `callBackUrl`, wait for the callback notification
   - If no `callBackUrl`, poll status by calling `GET https://api.kie.ai/api/v1/jobs/recordInfo`
4. **Get Results**: When `state` is `success`, extract generation results from `resultJson`

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Request successful |
| 400 | Invalid request parameters |
| 401 | Authentication failed, please check API Key |
| 402 | Insufficient account balance |
| 404 | Resource not found |
| 422 | Parameter validation failed |
| 429 | Request rate limit exceeded |
| 500 | Internal server error |

---

## Keyframe To Video (first + last frame)

Not in the reference-to-video text above. Field names from https://kie.ai/kling-4-0, confirmed by a real call on 2026-11-02.

- **Model**: `kling-4.0/keyframe-to-video`, same `createTask` and `recordInfo` flow.
- **input used**: `prompt`, `first_frame_url`, `last_frame_url`, `duration` (4), `resolution` (`1080p`), `aspect_ratio` (`auto`). The page also lists `keyframe_urls` for frames in between (not tried).
- **Price on the page**: 42.5 credits/s at 1080p, 28.5 at 720p, so 170 credits for 4 s at 1080p.
- **Output of the test**: 3:2 frames (1264x843) came back 1760x1176, 24 fps, with a real AAC sound track. The form has no sound field, so remove the sound afterwards.
- **In this repo**: `_scripts/generate_makeup_video.js --model kling-4.0/keyframe-to-video`.

