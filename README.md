# A Gabarda E-commerce 

Este proyecto es una tienda de ropa unisex con catálogo, filtrado por categorías, detalle de producto y carrito de compras.


## Tecnologias utilizadas 
 *React.JS*
 *JavaScript*
 *HTML5 y CSS3*

## Instrucciones de ejecucion

```BASH
    npm install
    npm run dev
```
**ctrl + C , para detener la terminal**

## Funcionalidades

- Navegación con React Router y un `Layout` con rutas anidadas (`Outlet`) , el NavBar y el CartWidget se ven en todas las páginas.
- `/` muestra el inicio con todos los productos.
- `/category/:categoryId` es para filtrar el listado por categorías (`damas`, `caballeros`).
- `/item/:id` muestra el detalle del producto (imagen, nombre, precio, descripción y stock).
- `*` muestra una página 404.
- `/cart` muestra el carrito: lista de productos con cantidad, precio unitario y subtotal, botón para eliminar cada uno, total de la compra, "Vaciar carrito" y un placeholder de "Finalizar compra".
- `CartWidget` muestra la cantidad total de productos en el carrito.
- Si el producto ya está en el carrito, se suma la cantidad (sin duplicar y sin superar el stock).

## Estructura de componentes

**Containers:** `ItemListContainer`, `ItemDetailContainer` (obtienen los datos).
**Presentación:** `ItemList`, `Item`, `ItemDetail`, `ItemCount`, `NavBar`, `CartWidget`.
**Layout:** `Layout` (NavBar + `Outlet`).
**Contexto:** `CartContext` / `CartProvider` con `addItem(item, quantity)`, `removeItem(itemId)`, `clear()`, `isInCart(id)`, `totalPrice()` y `totalProducts()`.
**Página:** `Cart`.

## Rutas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | ItemListContainer | Muestra todos los productos |
| `/category/:categoryId` | ItemListContainer | Filtra por categoría (`damas`, `caballeros`) |
| `/item/:id` | ItemDetailContainer | Detalle del producto |
| `/cart` | Cart | Carrito de compras |
| `*` | Error | Página 404 |

Todas las rutas están anidadas dentro de `Layout`, que muestra el `NavBar` (con el `CartWidget`) en cada página mediante `<Outlet />`.