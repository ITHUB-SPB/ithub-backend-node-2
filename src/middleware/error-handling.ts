import * as z from "zod"
import multer from "multer"
import type { ErrorRequestHandler } from "express"
import { formatError } from "./format-result.js"

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof z.ZodError)
        return void res.status(422).json({ success: false, error: z.flattenError(err) })
    if (err instanceof multer.MulterError)
        return void res.status(400).json(
            formatError(err.code === "LIMIT_FILE_SIZE" ? "File too large (max 2MB)" : err.message)
        )
    if (err instanceof Error && err.message === "Only JPEG/PNG allowed")
        return void res.status(400).json(formatError(err.message))
    console.error(err)
    res.status(500).json(formatError("Internal server error"))
}

export default errorHandler