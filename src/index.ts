import express from 'express'
import * as z from "zod"
import { ru } from "zod/locales"
import logger from './middleware/logging.js';
import { usersRouter } from './routes/products.js';
import errorHandler from './middleware/error-handling.js';

z.config(ru())

const app = express()

app.use('/static', express.static('assets'));
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(logger)

app.use('/api/products', usersRouter)

app.use(errorHandler);

app.listen(3000, () => console.log('Server started on http://localhost:3000'));