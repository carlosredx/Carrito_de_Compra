# Guion para Video Pitch de 5 Minutos

## 0:00 - 0:30 Presentacion

"Hola, presentamos Mi Almacen, una app movil hecha en React Native con Expo para gestionar un catalogo y carrito de compras de un almacen de barrio. Este proyecto corresponde al tema 6: Catalogo con Carrito de Compras."

## 0:30 - 1:20 Demo del catalogo

Muestra la pantalla principal, la lista de productos, el buscador y el filtro por categoria.

"Los productos se cargan desde una capa de servicio llamada `catalogService`, que simula una consulta asincrona a backend."

## 1:20 - 2:20 Demo del carrito

Muestra agregar producto, aumentar cantidad, disminuir cantidad, quitar producto y vaciar carrito.

"Cada accion actualiza el estado del carrito de forma inmutable. Usamos `.map()`, `.filter()` y spread operator para crear un nuevo estado."

## 2:20 - 3:10 Explicacion del total

Muestra `cartService.ts`.

"El total se calcula con `.reduce()`, porque necesitamos transformar todos los items del carrito en un unico valor numerico."

## 3:10 - 4:00 Persistencia local

Muestra `cartStorage.ts`.

"El carrito se guarda con `AsyncStorage`. Usamos `useEffect` para guardar automaticamente cuando cambia el carrito y otro `useEffect` para restaurarlo al iniciar la app."

## 4:00 - 4:40 TypeScript y seguridad

Muestra `store.ts`.

"TypeScript controla que cada producto tenga id, nombre, categoria, precio, stock y descripcion. La app no almacena tokens ni secretos en el dispositivo."

## 4:40 - 5:00 Cierre

"Mi Almacen demuestra componentes reutilizables, props, state, hooks, asincronia simulada, persistencia local y logica moderna de JavaScript aplicada a un caso chileno realista."
