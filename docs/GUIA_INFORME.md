# Guia para el Informe

## Introduccion

Este proyecto desarrolla una aplicacion movil llamada **Mi Almacen**, orientada a pequenos almacenes de barrio. Su objetivo es permitir que un usuario revise un catalogo de productos, agregue productos a un carrito y visualice el total de compra en tiempo real.

## Problema

Un almacen pequeno necesita una forma simple de mostrar productos y calcular compras sin depender de una caja compleja. La app resuelve este problema con un catalogo local, controles de cantidad y persistencia del carrito.

## Arquitectura

La app se divide en componentes visuales, servicios de logica, almacenamiento local, tipos TypeScript y datos simulados. Esta separacion mejora la mantenibilidad porque la interfaz no contiene directamente toda la logica del carrito.

## Componentizacion, props y state

- `ProductCard` recibe un `product`, la cantidad en carrito y una funcion `onAdd`.
- `CartItemRow` recibe un item del carrito y funciones para aumentar, disminuir o quitar.
- `StoreScreen` mantiene el estado principal con `useState`.

Estados importantes:

- `products`: catalogo disponible.
- `cart`: productos seleccionados.
- `search`: texto del buscador.
- `selectedCategory`: categoria activa.
- `isLoading`: estado de carga.
- `errorMessage`: mensaje de error.

## Logica ES6+

La app usa:

- `.map()` para renderizar productos y carrito.
- `.filter()` para buscar productos y eliminar items.
- `.find()` para detectar si un producto ya existe en el carrito.
- `.reduce()` para calcular el total.
- Spread operator (`...`) para crear nuevos arreglos y objetos.
- Optional chaining (`?.`) al validar datos restaurados desde almacenamiento local.

Fragmento clave:

```ts
export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
```

## Hooks y persistencia

La app usa `useEffect` para cargar datos al iniciar y otro `useEffect` para guardar el carrito cuando cambia. El arreglo de dependencias evita un bucle infinito porque cada efecto se ejecuta solo cuando corresponde.

## Calidad y seguridad

La app usa TypeScript para definir `Product` y `CartItem`, lo que evita errores comunes en el manejo de datos. No se guardan tokens, claves privadas ni secretos en el dispositivo. Solo se guarda informacion funcional del carrito.

## Pruebas sugeridas

- Agregar un producto al carrito.
- Aumentar y disminuir cantidad.
- Quitar un producto.
- Vaciar el carrito.
- Cerrar y volver a abrir la app para comprobar persistencia.
- Buscar productos por texto.
- Filtrar por categoria.
