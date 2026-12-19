import type { Product } from './schema.js'

export const products = new Map<number, Product>()
let lastId = 0

export function addProduct(fields: Omit<Product, 'id' | 'createdAt' | 'imageUrl'>) {
  const product = { ...fields, id: ++lastId, createdAt: new Date().toISOString() }
  products.set(product.id, product)
  return product
}
