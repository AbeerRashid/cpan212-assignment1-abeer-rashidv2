# City Weather API

This is a Express 5 service build with node.js 24 that looks up current weather conditions plus a 3 day forecast for citiyes using Open-Mateo. It handles single-city queries, compares 2 to 5 cities at the same time with partial results, maps upstream errors/timeouts cleanly, and caches valid lookups in memory with usage stats.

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
Abeer - Completed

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

## AI use

TODO (you): each AI tool you used and what for, or "No AI tools used."
