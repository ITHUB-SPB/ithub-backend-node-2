export type Category = "electronics" | "clothing" | "food" | "other"

export interface Product {
    id: number
    name: string
    price: number
    category: Category
    stock: number
    description?: string
    imageUrl?: string
    createdAt: string
}

export const products: Product[] = [
    {
        id: 1,
        name: "asd",
        price: 177,
        category: "other",
        stock: 13,
        description: "Descrip",
        createdAt: new Date().toISOString(),
    },
]