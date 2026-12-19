import { Router } from 'express'
import { z } from 'zod'
import { addProduct, products } from '../data.js'
import { create, patch, filters } from '../schema.js'
import { ApiError } from '../middleware/error-handling.js'
import { formatSuccess } from '../middleware/format-result.js'
import validate from '../middleware/validate.js'
import { upload, storeImage } from '../image.js'

const router: Router = Router()

function findProduct(value: unknown) {
  const id = z.coerce.number().int().positive().parse(value)
  const product = products.get(id)
  if (!product) throw new ApiError(404, 'Товар не найден')
  return product
}

router.get('/', (req, res) => {
  const { offset, limit, category, minPrice, maxPrice } = filters.parse(req.query)
  const list = []
  for (const product of products.values()) {
    if (category && product.category !== category) continue
    if (product.price < minPrice || product.price > maxPrice) continue
    list.push(product)
  }
  const result = formatSuccess(list.slice(offset, offset + limit))
  res.json({ ...result, total: list.length, offset, limit })
})

router.post('/', validate(create), (req, res) => {
  res.status(201).json(formatSuccess(addProduct(req.body)))
})

router.route('/:id')
  .get((req, res) => {
    res.json(formatSuccess(findProduct(req.params['id'])))
  })
  .put(validate(create), (req, res) => {
    const product = findProduct(req.params['id'])
    const { id, createdAt, imageUrl } = product
    const replacement: typeof product = { ...req.body, id, createdAt, imageUrl }
    products.set(id, replacement)
    res.json(formatSuccess(replacement))
  })
  .patch(validate(patch), (req, res) => {
    const product = findProduct(req.params['id'])
    Object.assign(product, req.body)
    res.json(formatSuccess(product))
  })
  .delete((req, res) => {
    const product = findProduct(req.params['id'])
    products.delete(product.id)
    res.json(formatSuccess(product))
  })

router.post('/:id/image', upload, async (req, res) => {
  const product = findProduct(req.params['id'])
  if (!req.file) throw new ApiError(400, 'Добавьте изображение в поле image')
  product.imageUrl = await storeImage(req.file)
  res.json(formatSuccess(product))
})

export default router
