import express from 'express';
import * as z from 'zod';
import { ru } from 'zod/locales';
import path from 'node:path';
import logger from './middleware/logging.js';
import errorHandler from './middleware/error-handling.js';
import { usersRouter } from './routes/products.js';
import { formatError } from './middleware/format-result.js';

z.config(ru());

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// статика
app.use('/static', express.static(path.resolve('assets')));

// логгер
app.use(logger);

// роутер
app.use('/api/products', usersRouter);

// 404
app.use((_request, response) => {
  response.status(404).json(formatError('Not Found'));
});

// error handler
app.use(errorHandler);

app.listen(3000, () => {
  console.log('Server started on http://localhost:3000');
});