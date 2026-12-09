GPT
GPT 5.5 (response)
POST
/codex/v1/responses
GPT-5.5 is OpenAI’s advanced reasoning model for agentic coding, knowledge work, scientific research, and complex multi-step task execution.
Multimodal Input
Supports mixed text, image, and file inputs in a single message.
Reasoning Control
Adjustable reasoning effort from low to xhigh.
Tools & Web Search
Integrates web search or custom function calling tools.
Unified Endpoint
Uses the unified /codex/v1/responses endpoint with model set to one of gpt-5-5.
Tools & tool_choice
The tools array enables web search or function calling capabilities.
CAUTION
Web Search and Function Calling are mutually exclusive.
In a single request you should choose only one: do not include both {"type": "web_search"} and {"type": "function", ...} in the same tools array.
Web Search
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
model
enum<string> 
required
Target model name. Allowed values: gpt-5-5.
Value:
gpt-5-5
Example:
gpt-5-5
stream
boolean 
optional
When true, responses stream in real time as server-sent events. When false, the full response is returned at once after completion. Default is true.
Default:
false
input
required
One of:

string

array[object (InputMessage)] 
Input can be a string.
reasoning
object 
optional
Reasoning configuration for the model.
effort
enum<string> 
optional
Reasoning effort level. Higher values provide more thorough reasoning but may increase latency. Defaults to "low".
Allowed values:
low
medium
high
xhigh
Default:
low
Example:
low
tools
array [oneOf] 
optional
Optional tools that the model may call. Either web search OR function calling should be configured, but not both simultaneously.
One of:

ToolWebSearch

ToolFunction
object
联网搜索工具配置。
type
enum<string> 
required
Value:
web_search
Example:
web_search
tool_choice
string 
optional
Tool selection behavior. When function tools are configured in tools, set this to auto so the model can decide when to call them.
Example:
auto
Examples
Responses
🟢200
text/event-stream
Request successful.
Bodytext/event-stream
SSE Envelope Structure
output
array [object] 
required
type
string 
required
id
string 
required
summary
array[string]
optional
role
string 
optional
content
array [object] 
optional
status
string 
optional
usage
object 
required
input_tokens_details
object 
optional
total_tokens
integer 
required
output_tokens
integer 
required
input_tokens
integer 
required
credits_consumed
number 
required
status
string 
required
🟠400
🟠401
🟠429
🔴500
Error

---

curl --location 'https://api.kie.ai/codex/v1/responses' \
--header 'Authorization: Bearer <token>' \
--header 'Content-Type: application/json' \
--data '{
    "model": "gpt-5-5",
    "stream": false,
    "input": [
        {
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": "What is in this image?"
                },
                {
                    "type": "input_image",
                    "image_url": "https://file.aiquickdraw.com/custom-page/akr/section-images/1759055072437dqlsclj2.png"
                }
            ]
        }
    ],
    "tools": [
        {
            "type": "web_search"
        }
    ],
    "reasoning": {
        "effort": "high"
    }
}'

---

{
  "output": [
    {
      "type": "reasoning",
      "id": "rs_xxx",
      "summary": []
    },
    {
      "type": "message",
      "role": "assistant",
      "id": "msg_xxx",
      "content": [
        {
          "type": "output_text",
          "text": "Hello! How can I help you today?"
        }
      ],
      "status": "completed"
    }
  ],
  "usage": {
    "input_tokens_details": {
      "cached_tokens": 58
    },
    "total_tokens": 4490,
    "output_tokens": 47,
    "input_tokens": 4443
  },
  "credits_consumed": 0.48,
  "status": "completed"
}