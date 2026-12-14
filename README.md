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

## Testing

TODO (you): one `curl` command for each of the 10 requests on the assignment page, with the status
code it should get on a freshly started server. On Windows, run these in Git Bash. An example to copy:

```bash
# Weather for a city: 200
curl -i "http://localhost:4000/api/weather?city=Toronto"
```

## Data source

TODO (you): credit Open-Meteo with a link to https://open-meteo.com/.

## AI use

TODO (you): each AI tool you used and what for, or "No AI tools used."
