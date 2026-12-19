import type { RequestHandler } from 'express'

const logger: RequestHandler = (req, res, next) => {
  const start = performance.now()
  res.once('finish', () => {
    const ms = (performance.now() - start).toFixed(1)
    console.log(req.method, req.originalUrl, res.statusCode, ms + ' ms')
  })
  next()
}

export default logger
