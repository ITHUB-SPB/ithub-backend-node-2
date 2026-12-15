import type { Request, Response } from "express"
import type { ZodType } from "zod"

export default function validate<T>(
    schema: ZodType<T>, kind: "body" | "query", handle: (input: T, res: Response) => void
) {
    return (req: Request, res: Response) => {
        const data: Record<string, unknown> | undefined = req[kind]
        if (data && kind === "body" && req.is("urlencoded")) {
            for (const key of ["price", "stock"])
                if (typeof data[key] === "string" && data[key].trim()) data[key] = Number(data[key])
        }
        return handle(schema.parse(data), res)
    }
}
