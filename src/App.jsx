import './css/App.css'
import ItemListContainer from './components/ItemListContainer'
import ItemDetailContainer from './components/ItemDetailContainer'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Error from './components/Error'
import Cart from './components/Cart'
import Layout from './components/Layout'
import Checkout from './components/Checkout'

function App() {
  return (
    <BrowserRouter>
  <CartProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ItemListContainer greeting="Bienvenido a A Gabarda" />} />
        <Route path="/category/:categoryId" element={<ItemListContainer greeting="Bienvenido a A Gabarda" />} />
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<Error />} />
      </Route>
    </Routes>
  </CartProvider>
</BrowserRouter>
  )
}

export default App