import type { RequestHandler } from 'express'
import type { ZodType } from 'zod'

export default function validate<T>(schema: ZodType<T>): RequestHandler<{ id?: string }, unknown, T> {
  return (req, _res, next) => {
    let input: unknown = req.body
    if (req.is('urlencoded') && input && typeof input === 'object') {
      input = Object.fromEntries(Object.entries(input).map(([key, value]) => {
        const numeric = key === 'price' || key === 'stock'
        return [key, numeric && typeof value === 'string' && value.trim() ? Number(value) : value]
      }))
    }
    req.body = schema.parse(input)
    next()
  }
}
