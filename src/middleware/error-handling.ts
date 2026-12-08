import * as z from "zod"
import { type Request, type Response, type NextFunction, response } from "express"
import { error } from "console"

const errorHandler = (
    error: Error,
    request: Request,
    Response: Response,
    next: NextFunction
) => {
    if (error instanceof z.ZodError) {
        response.status(422).json({
            success: false,
            error: z.flattenError(error)
        })
    } else {
        console.error(error)
        response.status(500).json({
            success: false,
            error: error.message
        })
    }
}

export default errorHandler