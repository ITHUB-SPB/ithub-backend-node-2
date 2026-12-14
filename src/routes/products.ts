import { Router } from "express"
import { products } from "../data.js"
import { createSchema, updateSchema, querySchema, paramsSchema, type Product } from "../schema.js"
import validate from "../middleware/validate.js"
import { upload, saveImage } from "../middleware/upload.js"
import { formatSuccess, formatError } from "../middleware/format-result.js"

declare module "express-serve-static-core" {
    interface Locals { product: Product }
}

export const productsRouter = Router()
let nextId = products.reduce((max, p) => Math.max(max, p.id), 0) + 1

productsRouter.param("id", (req, res, next) => {
    const { id } = paramsSchema.parse(req.params)
    const product = products.find(p => p.id === id)
    if (!product) return res.status(404).json(formatError("Товар не найден"))
    res.locals.product = product
    return next()
})

productsRouter.get("/", validate(querySchema, "query", (input, res) => {
    const { category, minPrice, maxPrice, page, limit } = input
    const list = products.filter(p =>
        (!category || p.category === category) &&
        (minPrice === undefined || p.price >= minPrice) &&
        (maxPrice === undefined || p.price <= maxPrice)
    )
    const data = list.slice((page - 1) * limit, page * limit)
    res.json({ ...formatSuccess(data), meta: { total: list.length, page, limit } })
}))

productsRouter.get("/:id", (_req, res) => res.json(formatSuccess(res.locals.product)))

productsRouter.post("/", validate(createSchema, "body", (input, res) => {
    const product: Product = { ...input, id: nextId++, createdAt: new Date().toISOString() }
    products.push(product)
    res.status(201).json(formatSuccess(product))
}))

productsRouter.put("/:id", validate(createSchema, "body", (input, res) => {
    const { product } = res.locals
    delete product.description
    Object.assign(product, input)
    res.json(formatSuccess(product))
}))

productsRouter.patch("/:id", validate(updateSchema, "body", (input, res) => {
    const { product } = res.locals
    Object.assign(product, input)
    res.json(formatSuccess(product))
}))

productsRouter.delete("/:id", (_req, res) => {
    const { product } = res.locals
    products.splice(products.indexOf(product), 1)
    res.json(formatSuccess({ id: product.id, message: "Deleted" }))
})

productsRouter.post("/:id/image", upload, async (req, res) => {
    if (!req.file) return res.status(400).json(formatError("Укажите файл в поле image"))
    const url = await saveImage(req.file)
    if (!url) return res.status(400).json(formatError("Допустимы только JPEG и PNG"))
    res.locals.product.imageUrl = url
    return res.json(formatSuccess(res.locals.product))
})
