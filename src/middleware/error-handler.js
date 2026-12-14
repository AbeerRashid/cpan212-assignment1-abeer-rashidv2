import { HttpError } from '../lib/http-error.js';

// express treats a middleware with four parameters as an error handler.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err); // pass along if headers already sent
  }

  // TODO (you): when err is an HttpError, respond with err.status and
  // { error: { message: err.message, details: err.details } }.
  if (err instanceof HttpError) {
    const payload = {
      message: err.message,
      ...(err.details !== undefined ? { details: err.details } : {}),
    };
    return res.status(err.status).json({ error: payload });
  }

  // Anything else is a bug. The details go to the terminal, never to the client.
  console.error(err);
  res.status(500).json({ error: { message: 'Internal server error' } });
}