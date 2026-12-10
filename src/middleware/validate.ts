import type { Request, Response, NextFunction } from "express"
import * as z from "zod"

declare global {
    namespace Express {
        interface Request {
            validated: { body?: unknown; query?: unknown; params?: unknown }
        }
    }
}

type Kind = "body" | "query" | "params"

export default function validate(schema: z.ZodType, kind: Kind) {
    return (req: Request, _: Response, next: NextFunction) => {
        const result = schema.safeParse(req[kind])
        if (!result.success) return next(result.error)
        req.validated ??= {}
        req.validated[kind] = result.data
        next()
    }
}