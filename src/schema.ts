import * as z from "zod"

const category = z.enum(["electronics", "clothing", "food", "other"])
const fields = z.strictObject({
    name: z.string().trim().min(2).max(100),
    price: z.number().positive(),
    category,
    stock: z.int().nonnegative(),
    description: z.string().max(500).optional(),
})

export const productSchema = fields.extend({
    id: z.int().positive(),
    createdAt: z.iso.datetime(),
    imageUrl: z.string().optional(),
})
export type Product = z.infer<typeof productSchema>

export const createSchema = fields.extend({ stock: fields.shape.stock.default(0) })
export const updateSchema = fields.partial()
export const paramsSchema = z.object({ id: z.coerce.number().int().positive() })
export const querySchema = z.object({
    category: category.optional(),
    minPrice: z.coerce.number().optional(),
    maxPrice: z.coerce.number().optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().default(10),
})
