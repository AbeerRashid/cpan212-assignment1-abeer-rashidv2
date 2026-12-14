# City Weather API

This is a Express 5 service build with node.js 24 that looks up current weather conditions plus a 3 day forecast for citiyes using Open-Mateo. It handles single-city queries, compares 2 to 5 cities at the same time with partial results, maps upstream errors/timeouts cleanly, and caches valid lookups in memory with usage stats

## Run it

TODO (you): the commands to install and start it, including copying `.env.example` to `.env`.
Abeer - Completed

## Environment variables

TODO (you): a table with every variable from `.env.example`, its default, and what it controls.
Abeer - Completed

| Variable | Default | Controls |
| --- | --- | --- |
| `PORT` | `4000` | The port the server listens on |
| `GEOCODING_URL` | `https://geocoding-api.open-meteo.com/v1` | Base URL of the geocoding API |
| `FORECAST_URL` | `https://api.open-meteo.com/v1` | Base URL of the forecast API |
| `UPSTREAM_TIMEOUT_MS` | `5000` | How long to wait for each Open-Meteo request (in milliseconds) |
| `CACHE_TTL_SECONDS` | `600` | How long a cached answer stays valid (in seconds) |

## Endpoints
TODO (you): each endpoint with an example request and a short description of the response.
Abeer - Completed

GET /api/weather?city=Toronto =
Validates city (2–60 trimmed characters), geocodes the city, fetches current weather and a 3-day daily forecast, and returns { data, attribution }.

GET /api/compare?cities=Toronto,Vancouver,Halifax =
Validates 2–5 unique comma-separated cities, runs all lookups concurrently with Promise.allSettled, and returns { data: { cities, summary }, attribution } with per-city results plus succeeded, failed, warmest, and coldest.

GET /api/cache/stats =
Returns { data: { entries, hits, misses, ttlSeconds } } for active (non-expired) cache entries and lookup counts.

## Testing

TODO (you): one `curl` command for each of the 10 requests on the assignment page, with the status
code it should get on a freshly started server. On Windows, run these in Git Bash. An example to copy:

```bash
# Weather for a city: 200
curl -i "http://localhost:4000/api/weather?city=Toronto"
```
Abeer - Completed - Results at the very bottom

# 1. Weather for a city: 200
curl -i "http://localhost:4000/api/weather?city=Toronto"

# 2. Same city again (cached): 200
curl -i "http://localhost:4000/api/weather?city=toronto"

# 3. Weather without a city: 400
curl -i "http://localhost:4000/api/weather"

# 4. Weather for a city that doesn't exist: 404
curl -i "http://localhost:4000/api/weather?city=Qwertyville"

# 5. Compare three cities: 200
curl -i "http://localhost:4000/api/compare?cities=Toronto,Vancouver,Halifax"

# 6. Compare with one city that doesn't exist: 200
curl -i "http://localhost:4000/api/compare?cities=Vancouver,Halifax,Qwertyville"

# 7. Compare too many cities: 400
curl -i "http://localhost:4000/api/compare?cities=Toronto,Vancouver,Halifax,Montreal,Ottawa,Calgary"

# 8. Compare with a repeated city: 400
curl -i "http://localhost:4000/api/compare?cities=Toronto,Halifax,toronto"

# 9. Cache stats: 200
curl -i "http://localhost:4000/api/cache/stats"

# 10. Unknown route: 404
curl -i "http://localhost:4000/api/unknown"

## Data source

TODO (you): credit Open-Meteo with a link to https://open-meteo.com/.
Abeer - Completed
Weather and geocoding data is provided by [Open-Meteo](https://open-meteo.com/).

## AI use

TODO (you): each AI tool you used and what for, or "No AI tools used."
Abeer - Completed

I used Gemini to understand concepts like `Promise.allSettled`, `AbortSignal.timeout`, and TTL caching
It also helped me talk through how the files connect and find or understand errors while testing
I wrote my own code and did not copy AI solutions instead of doing the work myself
Majority of it was to breakdown concepts to analogies and help with debugging


## Curl Results
abeer@LAPTOP-OCPN6QOI MINGW64 ~/OneDrive - Humber Polytechnic/CPAN/Fall 2026/CPAN 212/cpan212-fall-2026/assignments/cpan212-assignment1-abeer-rashidv2 (main)
$ curl -i http://localhost:4000/api/weather?city=Toronto
curl -i http://localhost:4000/api/weather?city=toronto
curl -i http://localhost:4000/api/weather
curl -i http://localhost:4000/api/weather?city=Qwertyville
curl -i http://localhost:4000/api/compare?cities=Toronto,Vancouver,Halifax
curl -i http://localhost:4000/api/compare?cities=Vancouver,Halifax,Qwertyville
curl -i http://localhost:4000/api/compare?cities=Toronto,Vancouver,Halifax,Montreal,Ottawa,Calgary
curl -i http://localhost:4000/api/compare?cities=Toronto,Halifax,toronto
curl -i http://localhost:4000/api/cache/stats
curl -i http://localhost:4000/api/unknown
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 802
ETag: W/"322-dHNWuwOdYC4vxEmRtXBchsg+rgE"
Date: Mon, 14 Dec 2026 02:06:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"data":{"location":{"name":"Toronto","region":"Ontario","country":"Canada","latitude":43.70643,"longitude":-79.39864,"timezone":"America/Toronto"},"current":{"time":"2026-12-13T21:00","temperatureC":7.7,"feelsLikeC":4.5,"humidityPercent":84,"windKmh":14.3,"weatherCode":3,"conditions":"Overcast"},"daily":[{"date":"2026-12-13","minC":4,"maxC":9.6,"precipitationChancePercent":36,"weatherCode":51,"conditions":"Light drizzle"},{"date":"2026-12-14","minC":2.7,"maxC":7.4,"precipitationChancePercent":100,"weatherCode":63,"conditions":"Moderate rain"},{"date":"2026-12-15","minC":0.3,"maxC":2.7,"precipitationChancePercent":87,"weatherCode":71,"conditions":"Slight snowfall"}],"fetchedAt":"2026-12-14T02:04:53.930Z","cached":true},"attribution":"Weather data by Open-Meteo.com (https://open-meteo.com/)"}HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 802
ETag: W/"322-dHNWuwOdYC4vxEmRtXBchsg+rgE"
Date: Mon, 14 Dec 2026 02:06:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"data":{"location":{"name":"Toronto","region":"Ontario","country":"Canada","latitude":43.70643,"longitude":-79.39864,"timezone":"America/Toronto"},"current":{"time":"2026-12-13T21:00","temperatureC":7.7,"feelsLikeC":4.5,"humidityPercent":84,"windKmh":14.3,"weatherCode":3,"conditions":"Overcast"},"daily":[{"date":"2026-12-13","minC":4,"maxC":9.6,"precipitationChancePercent":36,"weatherCode":51,"conditions":"Light drizzle"},{"date":"2026-12-14","minC":2.7,"maxC":7.4,"precipitationChancePercent":100,"weatherCode":63,"conditions":"Moderate rain"},{"date":"2026-12-15","minC":0.3,"maxC":2.7,"precipitationChancePercent":87,"weatherCode":71,"conditions":"Slight snowfall"}],"fetchedAt":"2026-12-14T02:04:53.930Z","cached":true},"attribution":"Weather data by Open-Meteo.com (https://open-meteo.com/)"}HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 102
ETag: W/"66-v6rylVyspU1oayUoGGZAguiCrNI"
Date: Mon, 14 Dec 2026 02:06:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"message":"Invalid query","details":{"city":"city is required and must be a single value"}}}HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 51
ETag: W/"33-O0pp+EoxYduDRLbfN8qeQGJPBZs"
Date: Mon, 14 Dec 2026 02:06:55 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"message":"City not found: Qwertyville"}}HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 2462
ETag: W/"99e-nLBGgO9kjPEVdoqD0jPYV4sG53c"
Date: Mon, 14 Dec 2026 02:06:55 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"data":{"cities":[{"city":"Toronto","ok":true,"weather":{"location":{"name":"Toronto","region":"Ontario","country":"Canada","latitude":43.70643,"longitude":-79.39864,"timezone":"America/Toronto"},"current":{"time":"2026-12-13T21:00","temperatureC":7.7,"feelsLikeC":4.5,"humidityPercent":84,"windKmh":14.3,"weatherCode":3,"conditions":"Overcast"},"daily":[{"date":"2026-12-13","minC":4,"maxC":9.6,"precipitationChancePercent":36,"weatherCode":51,"conditions":"Light drizzle"},{"date":"2026-12-14","minC":2.7,"maxC":7.4,"precipitationChancePercent":100,"weatherCode":63,"conditions":"Moderate rain"},{"date":"2026-12-15","minC":0.3,"maxC":2.7,"precipitationChancePercent":87,"weatherCode":71,"conditions":"Slight snowfall"}],"fetchedAt":"2026-12-14T02:04:53.930Z","cached":true}},{"city":"Vancouver","ok":true,"weather":{"location":{"name":"Vancouver","region":"British Columbia","country":"Canada","latitude":49.24966,"longitude":-123.11934,"timezone":"America/Vancouver"},"current":{"time":"2026-12-13T19:00","temperatureC":4,"feelsLikeC":1.7,"humidityPercent":98,"windKmh":5.9,"weatherCode":51,"conditions":"Light drizzle"},"daily":[{"date":"2026-12-13","minC":2.2,"maxC":5.2,"precipitationChancePercent":94,"weatherCode":61,"conditions":"Slight rain"},{"date":"2026-12-14","minC":3.9,"maxC":9.7,"precipitationChancePercent":100,"weatherCode":63,"conditions":"Moderate rain"},{"date":"2026-12-15","minC":3.3,"maxC":6.6,"precipitationChancePercent":86,"weatherCode":3,"conditions":"Overcast"}],"fetchedAt":"2026-12-14T02:04:59.258Z","cached":true}},{"city":"Halifax","ok":true,"weather":{"location":{"name":"Halifax","region":"Nova Scotia","country":"Canada","latitude":44.64269,"longitude":-63.57688,"timezone":"America/Halifax"},"current":{"time":"2026-12-13T22:00","temperatureC":0.5,"feelsLikeC":-2.8,"humidityPercent":81,"windKmh":5.8,"weatherCode":0,"conditions":"Clear sky"},"daily":[{"date":"2026-12-13","minC":-0.4,"maxC":5.5,"precipitationChancePercent":1,"weatherCode":3,"conditions":"Overcast"},{"date":"2026-12-14","minC":0.5,"maxC":9.8,"precipitationChancePercent":13,"weatherCode":51,"conditions":"Light drizzle"},{"date":"2026-12-15","minC":9.8,"maxC":13.2,"precipitationChancePercent":100,"weatherCode":63,"conditions":"Moderate rain"}],"fetchedAt":"2026-12-14T02:04:59.733Z","cached":true}}],"summary":{"succeeded":3,"failed":0,"warmest":"Toronto","coldest":"Halifax"}},"attribution":"Weather data by Open-Meteo.com (https://open-meteo.com/)"}HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 1801
ETag: W/"709-T7qU/mbi4G4+RALyYfdZjcrNfx4"
Date: Mon, 14 Dec 2026 02:06:55 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"data":{"cities":[{"city":"Vancouver","ok":true,"weather":{"location":{"name":"Vancouver","region":"British Columbia","country":"Canada","latitude":49.24966,"longitude":-123.11934,"timezone":"America/Vancouver"},"current":{"time":"2026-12-13T19:00","temperatureC":4,"feelsLikeC":1.7,"humidityPercent":98,"windKmh":5.9,"weatherCode":51,"conditions":"Light drizzle"},"daily":[{"date":"2026-12-13","minC":2.2,"maxC":5.2,"precipitationChancePercent":94,"weatherCode":61,"conditions":"Slight rain"},{"date":"2026-12-14","minC":3.9,"maxC":9.7,"precipitationChancePercent":100,"weatherCode":63,"conditions":"Moderate rain"},{"date":"2026-12-15","minC":3.3,"maxC":6.6,"precipitationChancePercent":86,"weatherCode":3,"conditions":"Overcast"}],"fetchedAt":"2026-12-14T02:04:59.258Z","cached":true}},{"city":"Halifax","ok":true,"weather":{"location":{"name":"Halifax","region":"Nova Scotia","country":"Canada","latitude":44.64269,"longitude":-63.57688,"timezone":"America/Halifax"},"current":{"time":"2026-12-13T22:00","temperatureC":0.5,"feelsLikeC":-2.8,"humidityPercent":81,"windKmh":5.8,"weatherCode":0,"conditions":"Clear sky"},"daily":[{"date":"2026-12-13","minC":-0.4,"maxC":5.5,"precipitationChancePercent":1,"weatherCode":3,"conditions":"Overcast"},{"date":"2026-12-14","minC":0.5,"maxC":9.8,"precipitationChancePercent":13,"weatherCode":51,"conditions":"Light drizzle"},{"date":"2026-12-15","minC":9.8,"maxC":13.2,"precipitationChancePercent":100,"weatherCode":63,"conditions":"Moderate rain"}],"fetchedAt":"2026-12-14T02:04:59.733Z","cached":true}},{"city":"Qwertyville","ok":false,"error":{"status":404,"message":"City not found: Qwertyville"}}],"summary":{"succeeded":2,"failed":1,"warmest":"Vancouver","coldest":"Halifax"}},"attribution":"Weather data by Open-Meteo.com (https://open-meteo.com/)"}HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 107
ETag: W/"6b-By+bEPp7Xf4kNOj7WQ6nkaKIBBc"
Date: Mon, 14 Dec 2026 02:06:56 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"message":"Invalid query","details":{"cities":"cities must contain between 2 and 5 city names"}}}HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 97
ETag: W/"61-AdJjk+Heb3Xu4mHfdCgvQULww3w"
Date: Mon, 14 Dec 2026 02:06:56 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"message":"Invalid query","details":{"cities":"\"toronto\" is listed more than once"}}}HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 61
ETag: W/"3d-V8Ca8QF2bjJPQUtISzK9QnxZp/8"
Date: Mon, 14 Dec 2026 02:06:57 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"data":{"entries":3,"hits":25,"misses":11,"ttlSeconds":600}}HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 53
ETag: W/"35-AhS1wMWzAZr9UaasnAJt7v0VyIk"
Date: Mon, 14 Dec 2026 02:06:57 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"message":"No route for GET /api/unknown"}}
abeer@LAPTOP-OCPN6QOI MINGW64 ~/OneDrive - Humber Polytechnic/CPAN/Fall 2026/CPAN 212/cpan212-fall-2026/assignments/cpan212-assignment1-abeer-rashidv2 (main)
$ 