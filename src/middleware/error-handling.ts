import type { ErrorRequestHandler } from 'express'
import { ZodError } from 'zod'
import { MulterError } from 'multer'
import { formatError } from './format-result.js'

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, next) => {
  if (res.headersSent) return next(err)
  if (err instanceof ZodError) {
    const details = err.issues.map(issue => ({ field: issue.path.join('.'), message: issue.message }))
    res.status(400).json(formatError('Проверьте данные', details))
  } else if (err instanceof MulterError) {
    const large = err.code === 'LIMIT_FILE_SIZE'
    res.status(large ? 413 : 400).json(formatError(large ? 'Размер больше 2 МБ' : 'Нужен один файл в поле image'))
  } else if (err instanceof ApiError) {
    res.status(err.status).json(formatError(err.message))
  } else if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json(formatError('Ошибка в JSON'))
  } else {
    res.status(500).json(formatError('Ошибка сервера'))
  }
}

export default errorHandler
