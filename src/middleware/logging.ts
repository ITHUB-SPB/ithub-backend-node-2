import type { Request, Response, NextFunction } from 'express';

const logger = (request: Request, response: Response, next: NextFunction) => {
  const start = process.hrtime.bigint();

  response.on('finish', () => {
    const end = process.hrtime.bigint();
    const durationMs = Number(end - start) / 1_000_000;
    console.log(
      `${request.method} ${request.originalUrl} ${response.statusCode} ${durationMs.toFixed(2)}ms`,
    );
  });

  next();
};

export default logger;