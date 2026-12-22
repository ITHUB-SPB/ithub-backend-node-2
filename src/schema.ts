import * as z from 'zod';

export const categorySchema = z.enum(['electronics', 'clothing', 'food', 'other']);

export const createProductSchema = z.strictObject({
  name: z.string().min(2).max(100),
  price: z.number().positive(),
  category: categorySchema,
  stock: z.number().int().min(0).default(0),
  description: z.string().max(500).optional(),
});

export const updateProductSchema = createProductSchema
  .partial()
  .extend({});

export const replaceProductSchema = z.strictObject({
  name: z.string().min(2).max(100),
  price: z.number().positive(),
  category: categorySchema,
  stock: z.number().int().min(0).default(0),
  description: z.string().max(500).optional(),
});

export const productIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const listProductsQuerySchema = z.object({
  category: categorySchema.optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ReplaceProductInput = z.infer<typeof replaceProductSchema>;
export type ListProductsQuery = z.infer<typeof listProductsQuerySchema>;