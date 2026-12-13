import type { Request, Response, NextFunction } from 'express';
import * as z from 'zod';
import { formatError } from './format-result.js';

type Kind = "body" | "query";

export default function validate(schema: z.ZodType, kind: Kind) {
  return (request: Request, response: Response, next: NextFunction) => {
    const result = schema.safeParse(request[kind]);
    
    if (!result.success) {
      const issues = result.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ');
      return response.status(400).json(formatError("Ошибка валидации", issues));
    }

    response.locals[kind] = result.data;
    next();
  };
}