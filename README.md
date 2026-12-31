# A Gabarda E-commerce

Este proyecto es una tienda de ropa unisex con catálogo, filtrado por categorías, detalle de producto, carrito de compras, registro e inicio de sesión de usuarios y checkout con generación de órdenes en Firebase.

## Tecnologias utilizadas
 *React.JS*
 *JavaScript*
 *HTML5 y CSS3*
 *React Router*
 *React Bootstrap*
 *Firebase (Firestore y Authentication)*

## Instrucciones de ejecucion

1. Instalar las dependencias:

```BASH
    npm install
```

2. Crear un archivo `.env` en la raíz del proyecto, copiando `.env.example`, y completar los valores con los datos de tu proyecto de Firebase (Configuración del proyecto > General > Configuración del SDK):

```
VITE_API_KEY=
VITE_AUTH_DOMAIN=
VITE_PROJECT_ID=
VITE_STORAGE_BUCKET=
VITE_MESSAGING_SENDER_ID=
VITE_APP_ID=
```

3. En la consola de Firebase, activar **Authentication > Método de acceso > Correo electrónico/contraseña** y crear la base de **Firestore Database**.

4. Publicar las reglas del archivo `firestore.rules` en **Firestore Database > Reglas**.

5. Iniciar el proyecto:

```BASH
    npm run dev
```

**ctrl + C , para detener la terminal**

El archivo `.env` está en el `.gitignore` y no se sube al repositorio porque contiene las claves del proyecto.

## Funcionalidades

- Navegación con React Router y un `Layout` con rutas anidadas (`Outlet`) , el NavBar y el CartWidget se ven en todas las páginas.
- `/` muestra el inicio con todos los productos, que se obtienen de la colección `productos` de Firestore.
- `/category/:categoryId` es para filtrar el listado por categorías (`damas`, `caballeros`).
- `/item/:id` muestra el detalle del producto (imagen, nombre, precio, descripción y stock).
- `*` muestra una página 404.
- `/cart` muestra el carrito: lista de productos con cantidad, precio unitario y subtotal, botón para eliminar cada uno, total de la compra, "Vaciar carrito" y "Finalizar compra".
- `/register` y `/login` permiten crear una cuenta e iniciar sesión con Firebase Authentication. El NavBar muestra el email del usuario y el botón "Salir" cuando hay sesión iniciada.
- `/checkout` muestra el formulario de compra si hay sesión iniciada; si no, muestra un aviso con los botones para ingresar o registrarse y después se vuelve al checkout.
- Al confirmar la compra se crea una orden en la colección `orders` de Firestore con los datos del comprador, el usuario logueado (`uid` y `email`), los productos, el total y la fecha. Se muestra el id de la orden y se vacía el carrito.
- `CartWidget` muestra la cantidad total de productos en el carrito.
- Si el producto ya está en el carrito, se suma la cantidad (sin duplicar y sin superar el stock).
- Si falla la carga de productos desde Firestore, se muestra una pantalla de error.

## Estructura de componentes

**Containers:** `ItemListContainer`, `ItemDetailContainer` (obtienen los datos).
**Presentación:** `ItemList`, `Item`, `ItemDetail`, `ItemCount`, `NavBar`, `CartWidget`, `LoaderComponent`.
**Layout:** `Layout` (NavBar + `Outlet`).
**Contexto:**
- `CartContext` / `CartProvider` con `addItem(item, quantity)`, `removeItem(itemId)`, `clear()`, `isInCart(id)`, `totalPrice()` y `totalProducts()`.
- `AuthContext` / `AuthProvider` con `user`, `loading`, `register(email, password)`, `login(email, password)` y `logout()`. Escucha la sesión con `onAuthStateChanged`.
**Páginas:** `Cart`, `Checkout`, `Login`, `Register`, `Error`.
**Rutas protegidas:** `PrivateRoute`.

## Rutas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | ItemListContainer | Muestra todos los productos |
| `/category/:categoryId` | ItemListContainer | Filtra por categoría (`damas`, `caballeros`) |
| `/item/:id` | ItemDetailContainer | Detalle del producto |
| `/cart` | Cart | Carrito de compras |
| `/login` | Login | Inicio de sesión |
| `/register` | Register | Registro de usuario |
| `/checkout` | Checkout (protegida) | Finalizar la compra y generar la orden |
| `*` | Error | Página 404 |

Todas las rutas están anidadas dentro de `Layout`, que muestra el `NavBar` (con el `CartWidget`) en cada página mediante `<Outlet />`.

## Firebase

**Colecciones de Firestore**

- `productos`: catálogo de la tienda (nombre, precio, categoría, descripción, stock e imagen).
- `orders`: órdenes de compra generadas desde el checkout.

**Reglas de seguridad** (archivo `firestore.rules`)

- `productos`: lectura pública, sin escritura desde la app.
- `orders`: solo se puede crear con sesión iniciada y a nombre del propio usuario (`usuario.uid` y `usuario.email` deben coincidir con los de la sesión). Cada usuario solo puede leer sus propias órdenes, y las órdenes no se pueden editar ni borrar.