import { initialProducts } from '../data/products';
import { Product } from '../types/store';

export async function getProducts(): Promise<Product[]> {
  // This simulates a backend request without adding server complexity to the assignment.
  return new Promise((resolve) => {
    setTimeout(() => {
      const products = [...initialProducts].sort((a, b) => a.name.localeCompare(b.name));
      resolve(products);
    }, 350);
  });
}
