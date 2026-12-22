import type { Request, Response, NextFunction } from 'express';
import * as z from 'zod';
import { formatError } from './format-result.js';

type Kind = 'body' | 'query';

export default function validate(schema: z.ZodType, kind: Kind) {
  return (request: Request, response: Response, next: NextFunction) => {
    const raw = kind === 'body' ? request.body : request.query;
    const result = schema.safeParse(raw);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
      response.status(400).json(formatError('Validation failed', details));
      return;
    }

    if (kind === 'body') {
      request.body = result.data;
    } else {
      (request as Request & { validatedQuery?: unknown }).validatedQuery = result.data;
    }

    next();
  };
}