import { Router } from "express"
import * as z from "zod"
import { products, type Product } from "../data.js"
import { createSchema, updateSchema, querySchema, paramsSchema } from "../schema.js"
import validate from "../middleware/validate.js"
import { upload } from "../middleware/upload.js"
import { formatSuccess, formatError } from "../middleware/format-result.js"
export const productsRouter = Router()
let nextId = products.reduce((m, p) => Math.max(m, p.id), 0) + 1

productsRouter.get("/", validate(querySchema, "query"), (req, res) => {
    const { category, minPrice, maxPrice, page, limit } =
        req.validated.query as z.infer<typeof querySchema>
    let list = products
    if (category) list = list.filter(p => p.category === category)
    if (minPrice !== undefined) list = list.filter(p => p.price >= minPrice)
    if (maxPrice !== undefined) list = list.filter(p => p.price <= maxPrice)
    const data = list.slice((page - 1) * limit, page * limit)
    res.json({ success: true, data, meta: { total: list.length, page, limit } })
})

productsRouter.get("/:id", validate(paramsSchema, "params"), (req, res) => {
    const { id } = req.validated.params as z.infer<typeof paramsSchema>
    const product = products.find(p => p.id === id)
    if (!product) return void res.status(404).json(formatError("Not found"))
    res.json(formatSuccess(product))
})

productsRouter.post("/", validate(createSchema, "body"), (req, res) => {
    const body = req.validated.body as z.infer<typeof createSchema>
    const product: Product = { id: nextId++, ...body, createdAt: new Date().toISOString() }
    products.push(product)
    res.status(201).json(formatSuccess(product))
})

productsRouter.put(
    "/:id",
    validate(paramsSchema, "params"),
    validate(createSchema, "body"),
    (req, res) => {
        const { id } = req.validated.params as z.infer<typeof paramsSchema>
        const i = products.findIndex(p => p.id === id)
        if (i < 0) return void res.status(404).json(formatError("Not found"))
        const body = req.validated.body as z.infer<typeof createSchema>
        products[i] = { ...body, id, createdAt: products[i].createdAt, imageUrl: products[i].imageUrl }
        res.json(formatSuccess(products[i]))
    }
)

productsRouter.patch(
    "/:id",
    validate(paramsSchema, "params"),
    validate(updateSchema, "body"),
    (req, res) => {
        const { id } = req.validated.params as z.infer<typeof paramsSchema>
        const product = products.find(p => p.id === id)
        if (!product) return void res.status(404).json(formatError("Not found"))
        Object.assign(product, req.validated.body)
        res.json(formatSuccess(product))
    }
)   

productsRouter.delete("/:id", validate(paramsSchema, "params"), (req, res) => {
    const { id } = req.validated.params as z.infer<typeof paramsSchema>
    const i = products.findIndex(p => p.id === id)
    if (i < 0) return void res.status(404).json(formatError("Not found"))
    products.splice(i, 1)
    res.json(formatSuccess({ id, message: "Deleted" }))
})

productsRouter.post(
    "/:id/image",
    validate(paramsSchema, "params"),
    upload.single("image"),
    (req, res) => {
        const { id } = req.validated.params as z.infer<typeof paramsSchema>
        const product = products.find(p => p.id === id)
        if (!product) return void res.status(404).json(formatError("Not found"))
        if (!req.file) return void res.status(400).json(formatError("No image"))
        product.imageUrl = `/static/${req.file.filename}`
        res.json(formatSuccess(product))
    }
)