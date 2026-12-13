type Product = {
  id: number;
  name: string;
  price: number;
  category: 'electronics' | 'clothing' | 'food' | 'other';
  stock: number;
  description?: string;
  imageUrl?: string;
  createdAt: string;
};

export const products: Product[] = [
  { id: 1, name: "Ноутбук", price: 100000, category: "electronics", stock: 5, createdAt: new Date().toISOString() },
  { id: 2, name: "Мышь", price: 4500, category: "electronics", stock: 50, createdAt: new Date().toISOString() }
];