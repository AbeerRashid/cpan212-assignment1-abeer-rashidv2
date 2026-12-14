import { Router } from 'express'; // Express router
import { getCityWeather } from '../lib/weather.js'; // Weather lookup + cache
import { parseCities, parseCity } from '../validators/weather-query.js'; // Query validators

const ATTRIBUTION = 'Weather data by Open-Meteo.com (https://open-meteo.com/)'; // Required attribution

export const weatherRouter = Router();

// this calculate counts and warmest/coldest city names
function summarizeCompare(results) {
  let succeeded = 0;
  let failed = 0;
  let warmest = null;
  let warmestTemp = -Infinity;
  let coldest = null;
  let coldestTemp = Infinity;

  for (const item of results) {
    if (item.ok) {
      succeeded += 1;
      const temp = item.weather?.current?.temperatureC;
      const name = item.weather?.location?.name ?? item.city;

      // Strict > and < keeps the first city on ties
      if (typeof temp === 'number') {
        if (temp > warmestTemp) {
          warmestTemp = temp;
          warmest = name;
        }
        if (temp < coldestTemp) {
          coldestTemp = temp;
          coldest = name;
        }
      }
    } else {
      failed += 1;
    }
  }

  return { succeeded, failed, warmest, coldest };
}

// TODO (you): GET /api/weather?city=Toronto
// Validate with parseCity, get the summary with getCityWeather, and respond
// with { data, attribution }. Routes never call fetch themselves.
weatherRouter.get('/weather', async (req, res) => {
  const city = parseCity(req.query.city); // Validate city input
  const data = await getCityWeather(city); // Fetch weather or cached result
  res.json({ data, attribution: ATTRIBUTION });
});

// TODO (you): GET /api/compare?cities=Toronto,Vancouver,Halifax
// Validate with parseCities, start every lookup at once with Promise.allSettled,
// then build the cities array and the summary described on the assignment page.
weatherRouter.get('/compare', async (req, res) => {
  const cities = parseCities(req.query.cities); // Validate cities list

  // Start all lookups concurrently and wait for all to settle
  const settled = await Promise.allSettled(cities.map((city) => getCityWeather(city)));

  // Preserve request order for each city result
  const cityResults = settled.map((outcome, index) => {
    const city = cities[index];
    if (outcome.status === 'fulfilled') {
      return { city, ok: true, weather: outcome.value };
    }

    const reason = outcome.reason;
    const status = typeof reason?.status === 'number' ? reason.status : 500;
    const message =
      status === 500
        ? 'Internal server error'
        : reason?.message || 'Could not retrieve weather for city';

    if (status === 500) {
      console.error(reason); // this would log unexpected error details
    }

    return { city, ok: false, error: { status, message } };
  });

  res.json({
    data: {
      cities: cityResults,
      summary: summarizeCompare(cityResults),
    },
    attribution: ATTRIBUTION,
  });
});