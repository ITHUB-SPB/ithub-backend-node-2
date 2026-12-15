import express from "express"
import * as z from "zod"
import { ru } from "zod/locales"
import { productsRouter } from "./routes/products.js"
import { assets } from "./middleware/upload.js"
import { formatError } from "./middleware/format-result.js"
import logger from "./middleware/logging.js"
import errorHandler from "./middleware/error-handling.js"

z.config(ru())
const app = express()

app.use(logger)
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use("/static", express.static(assets))
app.use("/api/products", productsRouter)
app.use((_req, res) => res.status(404).json(formatError("Маршрут не найден")))
app.use(errorHandler)

app.listen(3000, () => console.log("http://localhost:3000/api/products"))
