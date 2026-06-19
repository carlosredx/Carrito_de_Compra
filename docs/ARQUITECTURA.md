# Arquitectura del Proyecto

El proyecto se organiza como una app React Native con Expo y TypeScript. No incluye backend real porque el caso 6 evalua principalmente estado, componentes, renderizado, logica moderna y persistencia local. En su lugar se usa una capa de servicios que simula como se conectaria la app con un backend.

## Capas

| Capa | Archivos | Responsabilidad |
|---|---|---|
| Presentacion | `StoreScreen.tsx`, `components/` | Mostrar catalogo, carrito y controles |
| Logica | `cartService.ts` | Reglas del carrito y calculos |
| Datos | `products.ts` | Catalogo inicial simulado |
| Persistencia | `cartStorage.ts` | Guardar y recuperar carrito |
| Tipos | `store.ts` | Interfaces TypeScript |

## Flujo

1. `StoreScreen` carga productos desde `getProducts()`.
2. `StoreScreen` carga el carrito guardado con `loadCart()`.
3. Cuando el usuario agrega un producto, se llama `addProductToCart()`.
4. Esa funcion devuelve un nuevo arreglo, sin mutar el anterior.
5. React actualiza la pantalla.
6. `useEffect` detecta el cambio en `cart` y ejecuta `saveCart(cart)`.

## Fragmento clave

```ts
export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
```

Se usa `.reduce()` porque transforma varios items del carrito en un unico valor: el total de la compra.
