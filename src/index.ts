import express, { response } from 'express'
import * as z from "zod"
import { ru } from "zod/locales"
import path from "path";
import logger from './middleware/logging.js';
import { usersRouter } from './routes/products.js';

z.config(ru())

const app = express()

// подключение раздачи статики по виртуальному пути /static из директории /assets
app.use('/static', express.static('assets'));

// встроенные глобальные миддлвэа на парсинг тел в json и x-www-form-urlencoded
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// самописный миддлвэа на логгирование
app.use(logger)

app.get('/test-error', (require, response, next) => {
  next(new Error('Проверка связи! Ошибка поймана.'));
});
// app.get('/', (request, response) => {
//     response.end('TEST')
// })

// подключение роутера продуктов
app.use('/products', usersRouter)

// подключение обработчика not-found запросов
app.use((require, response) => {
    response.status(404).json({
        status: 'error',
        message: 'not found'
    })
})

// подключение глобального error-миддлвэа
app.use((error: any, require: express.Request, response: express.Response, next: express.NextFunction) => {
    console.error(error)

    const status = error.status || 500;
    const message = error.message || 'internal server error'

    response.status(status).json({
        status: 'error',
        message: message
    })
})

app.listen(8000)