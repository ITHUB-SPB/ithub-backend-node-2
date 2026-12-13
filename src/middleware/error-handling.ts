import type { Request, Response, NextFunction } from 'express';
import { formatError } from './format-result.js';

const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json(formatError("Внутренняя ошибка сервера", err.message));
};

export default errorHandler;