# Tema 6: Mi Almacen

Aplicacion movil desarrollada con **React Native + Expo + TypeScript** para el caso:

**"Mi Almacen - Catalogo con Carrito de Compras"**

El proyecto permite ver un catalogo de productos, agregarlos a un carrito, modificar cantidades y calcular el total de compra.

---

## 1. Requisitos

Antes de ejecutar el proyecto, cada integrante debe tener instalado:

- **Node.js** en version LTS.
- **npm**, que viene incluido con Node.js.
- **Expo Go** en el celular, solo si se quiere probar la app en telefono.

---

## 2. Instalacion del proyecto

npm install

## 3. Iniciar la app

npm run dev

## 4. Abrir la app en celular

Esta es la forma recomendada para probar una app React Native.

Pasos:

1. Instala **Expo Go** en el celular.
2. Ejecuta el proyecto con:

```bash
npm run dev
```

3. Espera a que aparezca el codigo QR.
4. Abre Expo Go y escanea el QR.
5. Manten la terminal abierta mientras pruebas la app.

Importante:

- El computador y el celular deben estar en la misma red Wi-Fi.

---

## 5. Abrir la app en navegador web

Si quieres probar la app en Chrome, Edge u otro navegador, primero instala el soporte web de Expo:


npx expo install react-dom react-native-web @expo/metro-runtime

npm run dev


Cuando aparezca el menu de Expo, presiona:

w


Eso abre la version web de la app.

Nota:

- Estas dependencias web no son obligatorias para usar Expo Go en celular.
- Solo son necesarias si se quiere ejecutar la app en navegador.

---


---

## 6. Que hace la app

- Muestra un catalogo de productos de un almacen de barrio.
- Permite buscar productos por texto.
- Permite filtrar productos por categoria.
- Permite agregar productos al carrito.
- Permite aumentar, disminuir o quitar productos del carrito.
- Calcula el total de compra con `.reduce()`.
- Actualiza el estado de forma inmutable usando spread operator (`...`), `.map()` y `.filter()`.
- Guarda el carrito localmente con `AsyncStorage`.
- Recupera el carrito al volver a abrir la app.

---

## 8. Arquitectura del proyecto

```text
tema6-mi-almacen/
|-- App.tsx
|-- package.json
|-- app.json
|-- tsconfig.json
|-- src/
|   |-- components/      UI reutilizable
|   |-- data/            Catalogo inicial simulado
|   |-- screens/         Pantalla principal
|   |-- services/        Logica de negocio y simulacion de backend
|   |-- storage/         Persistencia local con AsyncStorage
|   |-- theme/           Colores de la interfaz
|   |-- types/           Interfaces TypeScript
|   `-- utils/           Funciones auxiliares
`-- docs/
    |-- ARQUITECTURA.md
    |-- GUIA_INFORME.md
    `-- GUION_VIDEO.md
```

---

## 9. Por que no hay backend real

El tema 6 pide desarrollar un **catalogo con carrito de compras**, poniendo foco en:

- Componentes.
- Props y state.
- Actualizaciones inmutables.
- Renderizado de listas.
- Calculo del total con `.reduce()`.
- Persistencia local.

Por eso este proyecto no necesita un backend real. En su lugar usa una estructura parecida a una app profesional:

- `src/data/products.ts`: datos iniciales del catalogo.
- `src/services/catalogService.ts`: simula una llamada asincrona a backend.
- `src/services/cartService.ts`: contiene la logica del carrito.
- `src/storage/cartStorage.ts`: guarda el carrito en el dispositivo.

Si mas adelante se pide backend real, se puede reemplazar `catalogService.ts` por una llamada `fetch()` a una API sin cambiar los componentes visuales.

---

## 10. Evidencia para la rubrica

**Componentizacion**

- `ProductCard`
- `CartItemRow`
- `SummaryBar`
- `EmptyState`

**Props**

Los componentes reciben datos y funciones desde `StoreScreen`.

**State**

La pantalla principal maneja:

- `products`
- `cart`
- `search`
- `selectedCategory`
- `isLoading`
- `errorMessage`

**JavaScript moderno**

Se usan:

- `.map()`
- `.filter()`
- `.find()`
- `.reduce()`
- Spread operator (`...`)
- Optional chaining (`?.`)

**Hooks**

Se usan:

- `useState`
- `useEffect`
- `useMemo`

**Persistencia**

El carrito se guarda con `AsyncStorage`.

**TypeScript**

Se definen interfaces para `Product` y `CartItem`.

**Seguridad**

La app no almacena tokens, claves ni secretos en el cliente.

---

## 11. Problemas comunes

### Sale un QR en la terminal

Es normal. Ese QR se escanea con Expo Go para abrir la app en el celular.

### No abre en navegador al presionar `w`

Instala el soporte web:

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
```

Luego vuelve a ejecutar:

```bash
npm run dev
```

### El celular no conecta

Revisa que:

- El computador y el celular esten en la misma red Wi-Fi.
- Expo Go este instalado.
- La terminal siga abierta.

### Aparece una advertencia de versiones

Si Expo muestra una advertencia como:

```text
react-native - expected version ...
```

puedes corregirlo con:

```bash
npx expo install react-native
```

---

## 12. Resumen rapido

Instalar dependencias:

```bash
npm install
```
Iniciar app:

```bash
npm run dev
```

Celular:

```text
Escanear QR con Expo Go
```

Web:

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npm run dev
```

Luego presionar:

```text
w
```
