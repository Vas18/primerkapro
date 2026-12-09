> ## Verified against the live API, 2026-08-28 - corrections to the text below
>
> Probed with our free-plan key. What the vendor copy gets wrong:
>
> 1. **The response is a keyword UNIVERSE, not one keyword.** The documented single-object example
>    is wrong. The real shape is `{"result": [ ... ]}` - seed `color analysis` returned **595**
>    keywords in one request. That makes this a discovery tool first and a lookup tool second.
> 2. **There is no keyword difficulty**, despite the overview advertising "Keyword Difficulty".
>    `competition_index` is Google Ads ADVERTISER competition (0-100) and says nothing about how
>    hard a term is to rank for organically.
> 3. **`serp_feature_type` is dead.** It read `"Standard Organic"` on all 595 rows. Ignore it.
> 4. **Volumes are Google Ads Keyword Planner buckets** (10/20/.../390/480/590/720/880/1000...),
>    not continuous. Same underlying source as `_scripts/adwords.mjs`, so the two cannot be used
>    to corroborate each other.
>
> Undocumented fields that DO come back per row: `intent` + `intent_confidence`, `advice[]`,
> `content_gap_score`, `estimated_ctr`, `keyword_freshness`, `monetization_score`, and a 12-month
> `monthly_search_volumes[]` seasonality curve.
>
> Free plan: **100 requests/month** - the binding constraint on all English keyword work. Wrapped by
> [`_scripts/semrush.mjs`](../../../_scripts/semrush.mjs), which caches every pull to
> `_seo/_cache/keywords/` so re-filtering costs nothing. Key is `rapidApi` in `keys.json`.

---

API Overview
My free ranking checker tool can help you determine your website’s SEO ranking and find competitor websites that will move you to the top of Google’s SERP results.

This Keyword Tool API Find millions of keyword suggestions for your SEO. find Keyword, Volume, CPC (USD), Intent, Keyword Difficulty, SERP Features,Trend.

Please Move to My New API ➜
https://rapidapi.com/kakamereddy/api/smart-keyword-research-api

🚀 Moved to New API ➜ Compare Plans
📦 Plan	💡 New API	📜 Old API
💼 Pro Plan	$8.99	$9.99
🚀 Ultra Plan	$19.99	$25
🌐 Mega Plan	$49.99	$69.99
🔗 Subscribe Now
Developer Documentation: How to Connect and Use Keyword seoTool API

Steps for Integrating a Form and Sending API Requests
1. Install Flask

First, you need to install Flask if you haven't already:

pip install Flask
2. Create a Flask Application

Below is a full example that uses Flask to accept a keyword from the user and sends that keyword to the SEMrush Keyword Magic Tool API.

This guide will walk you through how to integrate the SEMrush Keyword Magic Tool API using Python's http.client library. We will cover connecting to the API, setting up the necessary headers, and retrieving keyword research data.

from flask import Flask, render_template, request
import http.client

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def keyword_search():
    if request.method == "POST":
        # Get the keyword and country code input from the form
        user_keyword = request.form.get("keyword")
        country_code = request.form.get("country_code")

        # API call to SEMrush using the user keyword and country code
        conn = http.client.HTTPSConnection("semrush-keyword-magic-tool.p.rapidapi.com")
        
        headers = {
            'x-rapidapi-key': "your-rapidapi-key",  # Replace with your actual API key
            'x-rapidapi-host': "semrush-keyword-magic-tool.p.rapidapi.com"
        }
        
        # Construct the API request URL with the user-provided keyword and country code
        conn.request("GET", f"/keyword-research?keyword={user_keyword}&country={country_code}", headers=headers)
        
        # Get response from the API
        res = conn.getresponse()
        data = res.read()
        
        # Decode the response data and pass it to the template for display
        decoded_data = data.decode("utf-8")
        
        return render_template("index.html", keyword=user_keyword, country_code=country_code, api_response=decoded_data)
    
    return render_template("index.html")


if __name__ == "__main__":
    app.run(debug=True)

3. Create a Basic HTML Form (index.html)

Create a file named index.html in a folder called templates within your project directory. This will serve as the user interface.

How It Works:

New Input for Country Code: The form now has an additional input field for the country code. The user can specify the two-letter country code (e.g., us for the USA, in for India).

Dynamically Build the API URL: The API request now includes both the keyword and country code. If the user inputs the keyword "email marketing" and country code "us", the request would look like:

Prerequisites

Python 3.x installed on your machine.
API Key from RapidAPI for SEMrush Keyword Magic Tool.
Step-by-Step Integration Guide
1. Install Required Libraries

Before you start, ensure that your Python environment is set up and that you have the required libraries. For this example, we will use Python's built-in http.client, so no additional libraries are needed.

2. Set Up Connection

We will use http.client.HTTPSConnection to establish a connection to the SEMrush Keyword Magic Tool API via RapidAPI.


import http.client

# Initialize HTTPS connection to SEMrush Keyword Magic Tool API via RapidAPI
conn = http.client.HTTPSConnection("semrush-keyword-magic-tool.p.rapidapi.com")

3. Define Headers

To authorize API requests, you need to include the required headers:

x-rapidapi-key: Your unique API key from RapidAPI. x-rapidapi-host: The host, which is "semrush-keyword-magic-tool.p.rapidapi.com" for this tool.


headers = {
    'x-rapidapi-key': "your-rapidapi-key",  # Replace with your actual API key
    'x-rapidapi-host': "semrush-keyword-magic-tool.p.rapidapi.com"
}
4. Send API Request

Once the connection and headers are set, you can send a GET request to the API. In this example, we are searching for the keyword "email marketing" in the US market:


conn.request("GET", "/keyword-research?keyword=email%20marketing&country=us", headers=headers)

5. Get the Response

After sending the request, the API will return a response. We will read this response and decode it from bytes to a string:


res = conn.getresponse()
data = res.read()

# Decode the byte data to a string and print the result
print(data.decode("utf-8"))

6. Example API Response

The following is an example response from the API when searching for "email marketing":


{
    "keyword": "email marketing",
    "avg_monthly_searches": 550000,
    "competition_value": "MEDIUM",
    "competition_index": 41,
    "High CPC": "$13.44",
    "Low CPC": "$0.66",
    "monthly_search_volumes": [
        {
            "month": "OCTOBER",
            "searches": 450000,
            "year": 2023
        }
    ]
}


7. Interpreting the Output

keyword: The keyword you searched for.
avg_monthly_searches: The average monthly search volume for the keyword.
competition_value: Describes the keyword's competitiveness (e.g., LOW, MEDIUM, HIGH).
competition_index: A numerical representation of competition.
High CPC: The highest cost-per-click (CPC) for the keyword.
Low CPC: The lowest CPC for the keyword.
monthly_search_volumes: Contains details of search volumes for specific months.
Example extracted output:


Keyword: email marketing
Average Monthly Searches: 550,000
Competition Value: MEDIUM
High CPC: $13.44
Low CPC: $0.66
Search Volume for October 2023: 450,000
8. Error Handling (Optional)

Always ensure to handle errors gracefully. You can implement basic error checking like so:


if res.status != 200:
    print(f"Error: {res.status}")
else:
    print(data.decode("utf-8"))
Final Notes

Make sure to replace the placeholder your-rapidapi-key with your actual API key.
You can modify the keyword and country parameters based on your specific use case.
For detailed API documentation, refer to the official API page on RapidAPI.
Moved to new API ➜
https://rapidapi.com/kakamereddy/api/smart-keyword-research-api
Pro Plan	$8.99 only
Ultra Plan	$19.99 only
Mega Plan	$39.99 only
Available Country Codes
The API supports the following country codes:

 
Code	Country
af	Afghanistan
al	Albania
dz	Algeria
as	American Samoa
ad	Andorra
ao	Angola
ai	Anguilla
aq	Antarctica
ag	Antigua and Barbuda
ar	Argentina
am	Armenia
aw	Aruba
au	Australia
at	Austria
az	Azerbaijan
bs	Bahamas
bh	Bahrain
bd	Bangladesh
bb	Barbados
by	Belarus
be	Belgium
bz	Belize
bj	Benin
bm	Bermuda
bt	Bhutan
bo	Bolivia
bq	Bonaire, Sint Eustatius and Saba
ba	Bosnia and Herzegovina
bw	Botswana
bv	Bouvet Island
br	Brazil
io	British Indian Ocean Territory
bn	Brunei Darussalam
bg	Bulgaria
bf	Burkina Faso
bi	Burundi
kh	Cambodia
cm	Cameroon
ca	Canada
cv	Cape Verde
ky	Cayman Islands
cf	Central African Republic
td	Chad
cl	Chile
cn	China
cx	Christmas Island
cc	Cocos (Keeling) Islands
co	Colombia
km	Comoros
cg	Congo
cd	Congo, the Democratic Republic of the
ck	Cook Islands
cr	Costa Rica
ci	Cote D'Ivoire
hr	Croatia
cu	Cuba
cw	Curaçao
cy	Cyprus
cz	Czech Republic
dk	Denmark
dj	Djibouti
dm	Dominica
do	Dominican Republic
ec	Ecuador
eg	Egypt
sv	El Salvador
gq	Equatorial Guinea
er	Eritrea
ee	Estonia
sz	Eswatini
et	Ethiopia
fk	Falkland Islands (Malvinas)
fo	Faroe Islands
fj	Fiji
fi	Finland
fr	France
gf	French Guiana
pf	French Polynesia
tf	French Southern Territories
ga	Gabon
gm	Gambia
ge	Georgia
de	Germany
gh	Ghana
gi	Gibraltar
gr	Greece
gl	Greenland
gd	Grenada
gp	Guadeloupe
gu	Guam
gt	Guatemala
gg	Guernsey
gn	Guinea
gw	Guinea-Bissau
gy	Guyana

    

Code	Country
ht	Haiti
hm	Heard Island and Mcdonald Islands
va	Holy See (Vatican City State)
hn	Honduras
hk	Hong Kong
hu	Hungary
is	Iceland
in	India
id	Indonesia
ir	Iran, Islamic Republic of
iq	Iraq
ie	Ireland
im	Isle of Man
il	Israel
it	Italy
jm	Jamaica
jp	Japan
je	Jersey
jo	Jordan
kz	Kazakhstan
ke	Kenya
ki	Kiribati
xk	Kosovo
kw	Kuwait
kg	Kyrgyzstan
la	Lao People's Democratic Republic
lv	Latvia
lb	Lebanon
ls	Lesotho
lr	Liberia
ly	Libya
li	Liechtenstein
lt	Lithuania
lu	Luxembourg
mo	Macao
mg	Madagascar
mw	Malawi
my	Malaysia
mv	Maldives
ml	Mali
mt	Malta
mh	Marshall Islands
mq	Martinique
mr	Mauritania
mu	Mauritius
yt	Mayotte
mx	Mexico
fm	Micronesia, Federated States of
md	Moldova, Republic of
mc	Monaco
mn	Mongolia
me	Montenegro
ms	Montserrat
ma	Morocco
mz	Mozambique
mm	Myanmar
na	Namibia
nr	Nauru
np	Nepal
nl	Netherlands
nc	New Caledonia
nz	New Zealand
ni	Nicaragua
ne	Niger
ng	Nigeria
nu	Niue
nf	Norfolk Island
kp	North Korea
mk	North Macedonia, Republic of
mp	Northern Mariana Islands
no	Norway
om	Oman
pk	Pakistan
pw	Palau
ps	Palestinian Territory, Occupied
pa	Panama
pg	Papua New Guinea
py	Paraguay
pe	Peru
ph	Philippines
pn	Pitcairn
pl	Poland
pt	Portugal
pr	Puerto Rico
qa	Qatar
re	Reunion
ro	Romania
ru	Russian Federation
rw	Rwanda
bl	Saint Barthélemy
sh	Saint Helena
kn	Saint Kitts and Nevis
lc	Saint Lucia
mf	Saint Martin (French part)
pm	Saint Pierre and Miquelon
vc	Saint Vincent and the Grenadines
ws	Samoa
sm	San Marino
st	Sao Tome and Principe
sa	Saudi Arabia
sn	Senegal
rs	Serbia
sc	Seychelles
sl	Sierra Leone
sg	Singapore
sx	Sint Maarten (Dutch part)
sk	Slovakia
si	Slovenia
sb	Solomon Islands
so	Somalia
za	South Africa
gs	South Georgia and the South Sandwich Islands
kr	South Korea
ss	South Sudan
es	Spain
lk	Sri Lanka
sd	Sudan
sr	Suriname
sj	Svalbard and Jan Mayen
se	Sweden
ch	Switzerland
sy	Syrian Arab Republic
tw	Taiwan
tj	Tajikistan
tz	Tanzania, United Republic of
th	Thailand
tl	Timor-Leste
tg	Togo
tk	Tokelau
to	Tonga
tt	Trinidad and Tobago
tn	Tunisia
tr	Turkey
tm	Turkmenistan
tc	Turks and Caicos Islands
tv	Tuvalu
ug	Uganda
ua	Ukraine
ae	United Arab Emirates
gb	United Kingdom
uk	United Kingdom
um	United States Minor Outlying Islands
us	United States of America
uy	Uruguay
uz	Uzbekistan
vu	Vanuatu
ve	Venezuela
vn	Vietnam
vg	Virgin Islands, British
vi	Virgin Islands, U.S.
wf	Wallis and Futuna
eh	Western Sahara
ye	Yemen
zm	Zambia
zw	Zimbabwe
ax	Åland Islands