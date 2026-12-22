import { Router } from 'express';
import type { Request } from 'express';
import multer from 'multer';
import path from 'node:path';
import { products } from '../data.js';
import type { Product } from '../data.js';
import {
  createProductSchema,
  updateProductSchema,
  replaceProductSchema,
  listProductsQuerySchema,
  productIdSchema,
} from '../schema.js';
import validate from '../middleware/validate.js';
import { formatSuccess, formatError } from '../middleware/format-result.js';

export const usersRouter = Router();

let nextId = 1;

// Multer для загрузки картинок
const storage = multer.diskStorage({
  destination: path.resolve('assets'),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || (file.mimetype === 'image/png' ? '.png' : '.jpg');
    cb(null, `${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG and PNG are allowed'));
    }
  },
});

usersRouter.get(
  '/',
  validate(listProductsQuerySchema, 'query'),
  (request, response) => {
    const q = (request as Request & { validatedQuery: { category?: string; minPrice?: number; maxPrice?: number; page: number; limit: number } }).validatedQuery;

    let filtered = products.slice();

    if (q.category) {
      filtered = filtered.filter((p) => p.category === q.category);
    }
    if (typeof q.minPrice === 'number') {
      filtered = filtered.filter((p) => p.price >= q.minPrice!);
    }
    if (typeof q.maxPrice === 'number') {
      filtered = filtered.filter((p) => p.price <= q.maxPrice!);
    }

    const total = filtered.length;
    const start = (q.page - 1) * q.limit;
    const paged = filtered.slice(start, start + q.limit);

    response.status(200).json(
      formatSuccess(paged, { total, page: q.page, limit: q.limit }),
    );
  },
);

usersRouter.get('/:id', (request, response) => {
  const parsed = productIdSchema.safeParse(request.params);
  if (!parsed.success) {
    response.status(400).json(formatError('Invalid product id'));
    return;
  }
  const product = products.find((p) => p.id === parsed.data.id);
  if (!product) {
    response.status(404).json(formatError('Product not found'));
    return;
  }
  response.status(200).json(formatSuccess(product));
});

usersRouter.post(
  '/',
  validate(createProductSchema, 'body'),
  (request, response) => {
    const body = request.body as {
      name: string;
      price: number;
      category: Product['category'];
      stock: number;
      description?: string;
    };

    const product: Product = {
      id: nextId++,
      name: body.name,
      price: body.price,
      category: body.category,
      stock: body.stock,
      ...(body.description !== undefined ? { description: body.description } : {}),
      createdAt: new Date().toISOString(),
    };

    products.push(product);
    response.status(201).json(formatSuccess(product));
  },
);

usersRouter.put(
  '/:id',
  validate(replaceProductSchema, 'body'),
  (request, response) => {
    const parsed = productIdSchema.safeParse(request.params);
    if (!parsed.success) {
      response.status(400).json(formatError('Invalid product id'));
      return;
    }
    const index = products.findIndex((p) => p.id === parsed.data.id);
    if (index === -1) {
      response.status(404).json(formatError('Product not found'));
      return;
    }
    const body = request.body as {
      name: string;
      price: number;
      category: Product['category'];
      stock: number;
      description?: string;
    };
    const existing = products[index]!;
    const updated: Product = {
      id: existing.id,
      name: body.name,
      price: body.price,
      category: body.category,
      stock: body.stock,
      ...(body.description !== undefined ? { description: body.description } : {}),
      ...(existing.imageUrl !== undefined ? { imageUrl: existing.imageUrl } : {}),
      createdAt: existing.createdAt,
    };
    products[index] = updated;
    response.status(200).json(formatSuccess(updated));
  },
);

usersRouter.patch(
  '/:id',
  validate(updateProductSchema, 'body'),
  (request, response) => {
    const parsed = productIdSchema.safeParse(request.params);
    if (!parsed.success) {
      response.status(400).json(formatError('Invalid product id'));
      return;
    }
    const index = products.findIndex((p) => p.id === parsed.data.id);
    if (index === -1) {
      response.status(404).json(formatError('Product not found'));
      return;
    }
    const existing = products[index]!;
    const body = request.body as Partial<{
      name: string;
      price: number;
      category: Product['category'];
      stock: number;
      description: string;
    }>;
    const updated: Product = {
      ...existing,
      ...(body.name !== undefined ? { name: body.name } : {}),
      ...(body.price !== undefined ? { price: body.price } : {}),
      ...(body.category !== undefined ? { category: body.category } : {}),
      ...(body.stock !== undefined ? { stock: body.stock } : {}),
      ...(body.description !== undefined ? { description: body.description } : {}),
    };
    products[index] = updated;
    response.status(200).json(formatSuccess(updated));
  },
);

usersRouter.delete('/:id', (request, response) => {
  const parsed = productIdSchema.safeParse(request.params);
  if (!parsed.success) {
    response.status(400).json(formatError('Invalid product id'));
    return;
  }
  const index = products.findIndex((p) => p.id === parsed.data.id);
  if (index === -1) {
    response.status(404).json(formatError('Product not found'));
    return;
  }
  products.splice(index, 1);
  response.status(204).send();
});

usersRouter.post('/:id/image', upload.single('image'), (request, response) => {
  const parsed = productIdSchema.safeParse(request.params);
  if (!parsed.success) {
    response.status(400).json(formatError('Invalid product id'));
    return;
  }
  const product = products.find((p) => p.id === parsed.data.id);
  if (!product) {
    response.status(404).json(formatError('Product not found'));
    return;
  }
  if (!request.file) {
    response.status(400).json(formatError('Image file is required'));
    return;
  }
  product.imageUrl = `/assets/${request.file.filename}`;
  response.status(200).json(formatSuccess(product));
});