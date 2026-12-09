https://api-docs.deepseek.com/api/fetch/

Fetch
POST
https://api.deepseek.com/v1/tools/fetch
Fetch a web page and return its title and content as Markdown. See the Search & Fetch guide for error handling and billing.

Request
application/json
Body

required

url
string
required
Possible values: non-empty and <= 8192 characters

The URL to fetch. Must be at most 8192 characters and an HTTP or HTTPS URL with a host. The URL must not contain a username or password.

Responses
200
OK, returns the fetched page content.

application/json
Schema
Example (from schema)
Example
{
  "title": "Example article",
  "content": "# Example article\n\nArticle content."
}

curl
python
go
nodejs
java
CURL
curl -L -X POST 'https://api.deepseek.com/v1/tools/fetch' \
-H 'Content-Type: application/json' \
-H 'Accept: application/json' \
-H 'Authorization: Bearer <TOKEN>' \
--data-raw '{
  "url": "string"
}'