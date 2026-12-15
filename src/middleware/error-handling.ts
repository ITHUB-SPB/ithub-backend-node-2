import * as z from "zod"
import multer from "multer"
import type { ErrorRequestHandler } from "express"
import { formatError } from "./format-result.js"

const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, next) => {
    if (res.headersSent) return next(err)
    if (err instanceof z.ZodError) {
        const errors = err.issues.map(i => [...i.path, i.message].join(": "))
        return res.status(422).json(formatError(errors.join("; ")))
    }
    if (err instanceof multer.MulterError)
        return res.status(400).json(formatError(err.code === "LIMIT_FILE_SIZE" ? "Максимум 2 МБ" : err.message))
    if (err instanceof Error && "status" in err && typeof err.status === "number" && err.status >= 400 && err.status < 500)
        return res.status(err.status).json(formatError(err.status === 413 ? "Слишком большой запрос" : "Некорректный запрос"))
    console.error(err)
    return res.status(500).json(formatError("Ошибка сервера"))
}

export default errorHandler
