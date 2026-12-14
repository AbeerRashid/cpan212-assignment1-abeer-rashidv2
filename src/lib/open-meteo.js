import { config } from '../config.js'; // Read base URLs and timeout
import { HttpError } from './http-error.js'; // Custom HTTP error

// This is the only file that calls fetch or knows Open-Meteo's URLs.
// The exact requests are on the assignment page.

// TODO (you): write a helper that fetches a URL and returns the parsed JSON.
//   - Pass signal: AbortSignal.timeout(config.upstreamTimeoutMs) to fetch.
//   - fetch resolves for every HTTP status, so check res.ok yourself.
//   - Turn every failure into an HttpError: 504 when the timeout fired
//     (err.name is 'TimeoutError'), 502 for a network failure, a status that
//     isn't ok, or a body that isn't JSON.
async function fetchJson(url, serviceLabel) {
  let res;
  try {
    // Abort request if upstream takes too long
    res = await fetch(url, {
      signal: AbortSignal.timeout(config.upstreamTimeoutMs),
    });
  } catch (err) {
    // Map timeout to 504 Gateway Timeout
    if (err?.name === 'TimeoutError') {
      throw new HttpError(
        504,
        `The ${serviceLabel} service did not respond within ${config.upstreamTimeoutMs} ms`
      );
    }
    // Map network/connection failures to 502 Bad Gateway
    throw new HttpError(502, `Could not get a valid response from the ${serviceLabel} service`);
  }

  // fetch doesn't reject on 404/500, so check res.ok
  if (!res.ok) {
    throw new HttpError(502, `Could not get a valid response from the ${serviceLabel} service`);
  }

  try {
    // Parse JSON response body
    return await res.json();
  } catch {
    // Invalid JSON -> 502
    throw new HttpError(502, `Could not get a valid response from the ${serviceLabel} service`);
  }
}

// TODO (you): look up a city with the geocoding API and return
// { name, region, country, latitude, longitude, timezone } for the first result.
// Throw a 404 HttpError when there are no results.
export async function geocodeCity(name) {
  // Encode query parameters safely
  const params = new URLSearchParams({
    name,
    count: '1',
    language: 'en',
    format: 'json',
  });
  const url = `${config.geocodingUrl}/search?${params.toString()}`;
  const data = await fetchJson(url, 'geocoding');

  // Missing or empty results -> 404
  if (!Array.isArray(data?.results) || data.results.length === 0) {
    throw new HttpError(404, `City not found: ${name}`);
  }

  // Use first result and null fallbacks for missing region/country
  const first = data.results[0];
  return {
    name: first.name,
    region: first.admin1 ?? null,
    country: first.country ?? null,
    latitude: first.latitude,
    longitude: first.longitude,
    timezone: first.timezone,
  };
}

// TODO (you): get the current weather and a 3-day daily forecast from the
// forecast API and return the parsed response.
export async function getForecast(latitude, longitude) {
  // Build forecast query with required parameters
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '3',
  });
  const url = `${config.forecastUrl}/forecast?${params.toString()}`;
  return fetchJson(url, 'forecast');
}