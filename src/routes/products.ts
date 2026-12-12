import { z } from "zod"
import { formatSuccess, formatError } from "../middleware/format-result.js"
import { Router } from "express"
import { products } from "../data.js"

const productSchema = z.object({
  name: z.string().min(1, "Название обязательно"),
  price: z.number().positive("Цена должна быть больше 0")
});

export const usersRouter = Router()

usersRouter.get("/", (request, response) => {
  response.json(products);
});

usersRouter.get("/:id", (request, response) => {
  const id = Number(request.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return response.status(404).json({ status: "error", message: "Product not found" });
  }

  response.json(product);
});

usersRouter.post("/", (request, response) => {
  //Валидация
  const result = productSchema.safeParse(request.body);
  
  if (!result.success) {
    // Если ошибка, берем первое сообщение и форматируем как ошибку
    return response.status(400).json(formatError(result.error.issues[0]?.message || "validation error"));
  }

  //Создание нового объекта
  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    ...result.data // Сюда попадают проверенные name и price
  };

  //Сохранение (пока просто в массив в памяти)
  products.push(newProduct);

  //Ответ
  response.status(201).json(formatSuccess(newProduct));
});

// 1. используйте данные из src/data
// 2. используйте миддлвэа на валидацию по схемам
// 3. используйте форматирование ответов (formatSuccess и formatError из примера)