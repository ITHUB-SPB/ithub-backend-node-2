import type { Product } from "./schema.js"

export const products: Product[] = [
    {
        id: 1, name: "asd", price: 177, category: "other", stock: 13,
        description: "Descrip", createdAt: new Date().toISOString(),
    },
]
