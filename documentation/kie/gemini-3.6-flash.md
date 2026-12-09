Gemini
Gemini 3.6 Flash (openai)
POST
/gemini-3-6-flash-openai/v1/chat/completions
Streaming Support
When stream: true is set in the request, the API returns responses as server-sent events (SSE) with Content-Type: text/event-stream. This allows for progressive response delivery, where message deltas are sent incrementally as they are generated. Each event contains partial message content, enabling real-time display of responses in your application.
Streaming Response Format:
Content-Type: text/event-stream
Each event line starts with data: followed by JSON
Events contain incremental message deltas
Final event indicates completion with finish_reason
Multimodal
Supports text and image inputs
Real-time Search
Google Search grounding enabled
Streaming
Server-sent events support
Flexible Roles
Multiple message roles supported
⚠️
Important: Unified Media Structure
To simplify integration, all media types (Images, Videos, Audio, or Documents) in the messages array share the exact same JSON structure:
The type field is fixed as "image_url"
The image_url key name remains unchanged for all file types
Only the url value points to your specific media file
// Example for Video/Audio/PDF/Image:

{ "type": "image_url", "image_url": { "url": "https://..." } }
Tools Parameter
The tools parameter is an optional array that allows you to define functions the model can call. The array can contain multiple objects. When using function calling, you can define multiple functions in the array.
Function Calling
Request
Authorization
Bearer Token
Provide your bearer token in the Authorization header when making requests to protected resources.
Example:
Authorization: Bearer ********************
Body Params
application/json
Required
messages
array[object (The messages parameter of the chat model)] 
required
An array of message objects. Each message has a role and content.
Unified Media File Format:
In the content array, whether it's images, videos, audio, or other document types, all media files use the same format structure:
The type field is always "image_url"
The image_url field name remains unchanged
The only thing that changes is the url value, which points to the corresponding media file address
For example: images, videos, audio, PDFs, and other documents all use the same { type: 'image_url', image_url: { url: '...' } } structure.
>= 1 items
role
enum<string> 
required
Message role
developer: Developer-provided instructions that the model should follow, regardless of user messages. In o1 models and newer versions, developer messages replace the previous system messages.
system: Developer-provided instructions that the model should follow, regardless of user messages. In o1 models and newer versions, please use developer messages instead.
user: Messages sent by end users, containing prompts or additional context information.
assistant: Messages sent by the model in response to user messages.
tool: Content of tool messages.
Allowed values:
developer
system
user
assistant
tool
content
array [oneOf] 
required
Message content array that can contain text and image objects.
Unified Media File Format:
Whether it's images, videos, audio, or other document types, all media files use the same format structure:
The type field is always "image_url"
The image_url field name remains unchanged
The only thing that changes is the url value, which points to the corresponding media file address
For example: images, videos, audio, PDFs, and other documents all use the same { type: 'image_url', image_url: { url: '...' } } structure.
stream
boolean 
optional
If set to true, partial message deltas will be sent as server-sent events. Default is true.
Default:
true
tools
optional
include_thoughts
boolean 
optional
Whether to include thought output.
Example:
true
reasoning_effort
enum<string> 
optional
Thinking level.
Allowed values:
low
high
Example:
high
Examples
Responses
🟢200
application/json
Request successful.
Bodyapplication/json
id
string 
optional
Unique identifier for the chat completion
Example:
chatcmpl-example-123
object
string 
optional
Object type
Example:
chat.completion
created
integer <int64>
optional
Unix timestamp of when the completion was created
Example:
1677652288
model
string 
optional
Model name
Example:
gemini-2.5-flash
choices
array [object] 
optional
Array of completion choices
index
integer 
required
Index of the choice
Example:
0
message
object 
required
finish_reason
string 
required
Reason why the completion finished
Example:
stop
usage
object 
optional
prompt_tokens
integer 
required
Number of tokens in the prompt
Example:
10
completion_tokens
integer 
required
Number of tokens in the completion
Example:
50
total_tokens
integer 
required
Total number of tokens
Example:
60
🟠400
🟠401
🟠429
🔴500
Request
cURL
cURL-Windows
Httpie
wget
PowerShell
curl --location 'https://api.kie.ai/gemini-3-6-flash-openai/v1/chat/completions' \
--header 'Authorization: Bearer <token>' \
--header 'Content-Type: application/json' \
--data '{
    "messages": [
        {
            "role": "user",
            "content": [
                {
                    "type": "text",
                    "text": "What is in this image?"
                },
                {
                    "type": "image_url",
                    "image_url": {
                        "url": "https://file.aiquickdraw.com/custom-page/akr/section-images/1759055072437dqlsclj2.png"
                    }
                }
            ]
        }
    ],
    "tools": [
        {
            "type": "function",
            "function": {
                "name": "googleSearch"
            }
        }
    ],
    "stream": true,
    "include_thoughts": true,
    "reasoning_effort": "high"
}'
Response
{
    "candidates": [
        {
            "content": {
                "role": "model",
                "parts": [
                    {
                        "functionCall": {
                            "args": {
                                "location": "Beijing"
                            },
                            "name": "get_weather_forecast",
                            "id": "gp737npz"
                        },
                        "thoughtSignature": "Es8CCswCAb4example"
                    }
                ]
            },
            "finishReason": "STOP"
        }
    ],
    "modelVersion": "gemini-3-6-flash",
    "usageMetadata": {
        "candidatesTokenCount": 18,
        "thoughtsTokenCount": 55,
        "totalTokenCount": 325,
        "promptTokenCount": 252
    },
    "credits_consumed": 0.01,
    "responseId": "xRS0aZC5BNHVz7IPuaO42Qk"
}