export type Category = 'electronics' | 'clothing' | 'food' | 'other';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  stock: number;
  description?: string;
  imageUrl?: string;
  createdAt: string;
}

export const products: Product[] = [];