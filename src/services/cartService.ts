import { CartItem, Product } from '../types/store';

export function addProductToCart(cart: CartItem[], product: Product): CartItem[] {
  const existingItem = cart.find((item) => item.product.id === product.id);

  if (!existingItem) {
    return [...cart, { product, quantity: 1 }];
  }

  return cart.map((item) => {
    if (item.product.id !== product.id) {
      return item;
    }

    return {
      ...item,
      quantity: Math.min(item.quantity + 1, item.product.stock),
    };
  });
}

export function decreaseProductQuantity(cart: CartItem[], productId: string): CartItem[] {
  return cart
    .map((item) => {
      if (item.product.id !== productId) {
        return item;
      }

      return {
        ...item,
        quantity: item.quantity - 1,
      };
    })
    .filter((item) => item.quantity > 0);
}

export function removeProductFromCart(cart: CartItem[], productId: string): CartItem[] {
  return cart.filter((item) => item.product.id !== productId);
}

export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
}

export function getCartItemCount(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

export function getProductQuantity(cart: CartItem[], productId: string): number {
  return cart.find((item) => item.product.id === productId)?.quantity ?? 0;
}
