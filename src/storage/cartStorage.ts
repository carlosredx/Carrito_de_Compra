import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem } from '../types/store';

const CART_STORAGE_KEY = '@mi-almacen/cart';

export async function saveCart(cart: CartItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn('Cart persistence failed', error);
    throw new Error('No se pudo guardar el carrito.');
  }
}

export async function loadCart(): Promise<CartItem[]> {
  try {
    const rawCart = await AsyncStorage.getItem(CART_STORAGE_KEY);

    if (!rawCart) {
      return [];
    }

    const parsedCart = JSON.parse(rawCart) as CartItem[];

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    return parsedCart.filter((item) => item?.product?.id && item.quantity > 0);
  } catch (error) {
    console.warn('Cart restore failed', error);
    return [];
  }
}
