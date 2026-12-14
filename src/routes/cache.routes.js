import { Router } from 'express'; // Express router
import { getCacheStats } from '../lib/weather.js'; // Cache stats helper

export const cacheRouter = Router();

// TODO (you): respond with { data: <the cache statistics> }.
cacheRouter.get('/cache/stats', (req, res) => {
  res.json({ data: getCacheStats() }); // Send cache stats JSON
});