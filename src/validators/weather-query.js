import { HttpError } from '../lib/http-error.js'; // 400 error class

// TODO (you): check ?city= and return the trimmed city name. Throw a 400
// HttpError with details.city when it breaks a rule from the assignment page.
export function parseCity(value) {
  // Reject missing or repeated parameters (arrays)
  if (typeof value !== 'string') {
    throw new HttpError(400, 'Invalid query', {
      city: 'city is required and must be a single value',
    });
  }

  // Check trimmed length (2 to 60 characters)
  const trimmed = value.trim();
  if (trimmed.length < 2 || trimmed.length > 60) {
    throw new HttpError(400, 'Invalid query', {
      city: 'city must be 2 to 60 characters',
    });
  }

  return trimmed;
}

// TODO (you): check ?cities= and return an array of trimmed city names. Throw a
// 400 HttpError with details.cities when it breaks a rule from the assignment page.
export function parseCities(value) {
  // Reject missing or repeated parameters
  if (typeof value !== 'string') {
    throw new HttpError(400, 'Invalid query', {
      cities: 'cities is required and must be a single comma-separated list',
    });
  }

  // Require 2 to 5 comma-separated entries
  const rawParts = value.split(',');
  if (rawParts.length < 2 || rawParts.length > 5) {
    throw new HttpError(400, 'Invalid query', {
      cities: 'cities must contain between 2 and 5 city names',
    });
  }

  const seenLower = new Set();
  const cities = [];

  for (const raw of rawParts) {
    const trimmed = raw.trim();

    // Reject empty items, trailing commas, or out-of-range lengths
    if (trimmed.length < 2 || trimmed.length > 60) {
      throw new HttpError(400, 'Invalid query', {
        cities: 'each city name must be 2 to 60 characters and cannot be empty',
      });
    }

    // Reject duplicates ignoring case
    const lower = trimmed.toLowerCase();
    if (seenLower.has(lower)) {
      throw new HttpError(400, 'Invalid query', {
        cities: `"${trimmed}" is listed more than once`,
      });
    }

    seenLower.add(lower);
    cities.push(trimmed);
  }

  return cities;
}