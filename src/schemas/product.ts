import { z } from 'zod';

const categories = ['electronics', 'clothing', 'food', 'other'] as const;

export const createProductSchema = z.object({
  name: z.string().min(2, "Минимум 2 символа").max(100, "Максимум 100 символов"),
  price: z.number().positive("Цена должна быть больше 0"),
  category: z.enum(categories),
  stock: z.number().int().min(0).default(0),
  description: z.string().max(500, "Максимум 500 символов").optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const querySchema = z.object({
  category: z.enum(categories).optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).default(10),
});