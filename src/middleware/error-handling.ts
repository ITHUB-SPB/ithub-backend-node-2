import type { Request, Response, NextFunction } from 'express';
import { formatError } from './format-result.js';

interface HttpError extends Error {
  status?: number;
  details?: unknown;
}

const errorHandler = (
  err: HttpError,
  _request: Request,
  response: Response,
  _next: NextFunction,
) => {
  const status = typeof err.status === 'number' ? err.status : 500;
  const message = err.message || 'Internal Server Error';
  response.status(status).json(formatError(message, err.details));
};

export default errorHandler;