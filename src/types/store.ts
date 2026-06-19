export type ProductCategory = 'Abarrotes' | 'Bebidas' | 'Limpieza' | 'Panaderia';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
