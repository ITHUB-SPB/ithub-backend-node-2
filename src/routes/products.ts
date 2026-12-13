import { Router } from "express";
import { products } from "../data.js";
import { formatSuccess, formatError } from "../middleware/format-result.js";
import validate from "../middleware/validate.js";
import { createProductSchema, updateProductSchema, querySchema } from "../schemas/product.js";
import upload from "../middleware/upload.js";

export const usersRouter = Router();

usersRouter.get("/", validate(querySchema, "query"), (req, res) => {
  const query = req.query as unknown as {
  category?: 'electronics' | 'clothing' | 'food' | 'other';
  minPrice?: number;
  maxPrice?: number;
  page: number;
  limit: number;
};
const { category, minPrice, maxPrice } = query;
const page = query.page ?? 1;
const limit = query.limit ?? 10;

  let filtered = [...products];
  if (category) filtered = filtered.filter(p => p.category === category);
  if (minPrice !== undefined) filtered = filtered.filter(p => p.price >= minPrice);
  if (maxPrice !== undefined) filtered = filtered.filter(p => p.price <= maxPrice);

  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  res.json(formatSuccess(data, { total, page, limit }));
});

usersRouter.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json(formatError("Товар не найден"));
  res.json(formatSuccess(product));
});

usersRouter.post("/", validate(createProductSchema, "body"), (req, res) => {
  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  products.push(newProduct);
  res.status(201).json(formatSuccess(newProduct));
});

usersRouter.put("/:id", validate(createProductSchema, "body"), (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json(formatError("Товар не найден"));

  const updated = { ...req.body, id, createdAt: products[index]!.createdAt };
  products[index] = updated;
  res.json(formatSuccess(updated));
});

usersRouter.patch("/:id", validate(updateProductSchema, "body"), (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json(formatError("Товар не найден"));

  products[index] = { ...products[index]!, ...req.body };
  res.json(formatSuccess(products[index]!));
});

usersRouter.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json(formatError("Товар не найден"));

  products.splice(index, 1);
  res.status(204).send();
});

usersRouter.post("/:id/image", upload.single("image"), (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json(formatError("Товар не найден"));
  if (!req.file) return res.status(400).json(formatError("Файл не загружен"));

  product.imageUrl = `/static/${req.file.filename}`;
  res.json(formatSuccess(product));
});