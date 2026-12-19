import { z } from 'zod'

const category = z.enum(['electronics', 'clothing', 'food', 'other'])

export const productSchema = z.strictObject({
  id: z.int().positive(),
  name: z.string().trim().min(2).max(100),
  category,
  price: z.number().positive(),
  description: z.string().max(500).optional(),
  stock: z.int().min(0),
  createdAt: z.iso.datetime(),
  imageUrl: z.string().optional()
})

export type Product = z.infer<typeof productSchema>

const editable = productSchema.omit({ id: true, createdAt: true, imageUrl: true })
export const create = editable.extend({ stock: editable.shape.stock.default(0) })
export const patch = editable.partial().refine(body => Object.keys(body).length > 0, 'Нет полей для изменения')

export const filters = z.object({
  category: category.optional(),
  minPrice: z.coerce.number().min(0).default(0),
  maxPrice: z.coerce.number().min(0).default(Number.MAX_VALUE),
  offset: z.coerce.number().int().min(0).default(0),
  limit: z.coerce.number().int().positive().default(10)
}).refine(q => q.minPrice <= q.maxPrice, 'Минимальная цена выше максимальной')
