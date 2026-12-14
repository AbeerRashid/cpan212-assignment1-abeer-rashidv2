import { config } from '../config.js'; // cache TTL setting
import { TtlCache } from './cache.js'; // in-memory TTL cache
import { geocodeCity, getForecast } from './open-meteo.js'; // geocoding and forecast calls
import { describeWeatherCode } from './weather-codes.js'; // weather code text mapping

// TODO (you): create one cache for the whole app, with a time to live of
// config.cacheTtlSeconds.
const weatherCache = new TtlCache(config.cacheTtlSeconds);

// this formats geocoding and forecast data into the required summary
function buildWeatherSummary(geo, forecast, fetchedAt) {
  const current = forecast.current ?? {};
  const daily = forecast.daily ?? {};
  const dates = Array.isArray(daily.time) ? daily.time : [];

  // Copy 3 days in order
  const dailySummary = dates.slice(0, 3).map((date, i) => ({
    date,
    minC: daily.temperature_2m_min?.[i] ?? null,
    maxC: daily.temperature_2m_max?.[i] ?? null,
    precipitationChancePercent: daily.precipitation_probability_max?.[i] ?? null,
    weatherCode: daily.weather_code?.[i] ?? null,
    conditions: describeWeatherCode(daily.weather_code?.[i]),
  }));

  return {
    location: {
      name: geo.name,
      region: geo.region,
      country: geo.country,
      latitude: geo.latitude,
      longitude: geo.longitude,
      timezone: geo.timezone,
    },
    current: {
      time: current.time ?? null,
      temperatureC: current.temperature_2m ?? null,
      feelsLikeC: current.apparent_temperature ?? null,
      humidityPercent: current.relative_humidity_2m ?? null,
      windKmh: current.wind_speed_10m ?? null,
      weatherCode: current.weather_code ?? null,
      conditions: describeWeatherCode(current.weather_code),
    },
    daily: dailySummary,
    fetchedAt,
  };
}

// TODO (you): return the weather summary for one city, in the shape shown on
// the assignment page. Check the cache first. On a miss, geocode the city, get
// the forecast, build the summary, store it, and return it with cached: false.
// On a hit, return the stored summary with cached: true.
export async function getCityWeather(city) {
  const trimmed = city.trim();
  const cacheKey = trimmed.toLowerCase(); // Normalized cache key
  const cachedSummary = weatherCache.get(cacheKey);

  // Ccache hit: keep original fetchedAt and return cached: mark as true
  if (cachedSummary) {
    return {
      ...cachedSummary,
      cached: true,
    };
  }

  // cache miss: geocode coordinates first, then fetch forecast
  const geo = await geocodeCity(trimmed);
  const forecast = await getForecast(geo.latitude, geo.longitude);
  const fetchedAt = new Date().toISOString();
  const summary = buildWeatherSummary(geo, forecast, fetchedAt);

  // cache only successful results
  weatherCache.set(cacheKey, summary);

  return {
    ...summary,
    cached: false,
  };
}

// TODO (you): return the cache statistics for GET /api/cache/stats.
export function getCacheStats() {
  return weatherCache.stats(); // Return current stats
}