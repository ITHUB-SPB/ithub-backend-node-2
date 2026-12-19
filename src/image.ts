import type { RequestHandler } from 'express'
import multer from 'multer'
import { writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { ApiError } from './middleware/error-handling.js'

const maxSize = 2 * 1024 * 1024
export const upload: RequestHandler = multer({ limits: { fileSize: maxSize + 1 } }).single('image')

export async function storeImage(file: Express.Multer.File) {
  const bytes = file.buffer
  if (bytes.length > maxSize) throw new ApiError(413, 'Размер больше 2 МБ')
  if (bytes.length < 12) throw new ApiError(400, 'Повреждённое изображение')
  let ext: string
  if (file.mimetype === 'image/png' && bytes.toString('hex', 0, 8) === '89504e470d0a1a0a') {
    ext = 'png'
  } else if (file.mimetype === 'image/jpeg' && bytes.toString('hex', 0, 3) === 'ffd8ff') {
    ext = 'jpg'
  } else {
    throw new ApiError(400, 'Разрешены только PNG и JPEG')
  }
  const name = randomUUID() + '.' + ext
  await writeFile('assets/' + name, bytes)
  return '/static/' + name
}
