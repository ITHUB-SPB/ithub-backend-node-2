import * as z from "zod"

const category = z.enum(["electronics", "clothing", "food", "other"])

export const createSchema = z.strictObject({
    name: z.string().min(2).max(100),
    price: z.number().positive(),
    category,
    stock: z.number().int().min(0).default(0),
    description: z.string().max(500).optional(),
})

export const updateSchema = createSchema.partial()

export const querySchema = z.object({
    category: category.optional(),
    minPrice: z.coerce.number().optional(),
    maxPrice: z.coerce.number().optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().default(10),
})

export const paramsSchema = z.object({ id: z.coerce.number().int().positive() })