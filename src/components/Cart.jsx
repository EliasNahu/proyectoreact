import { useContext } from 'react'
import { cartContext } from '../context/CartContext'
import {useState} from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'

const Cart = () => {
  const { cart } = useContext(cartContext);

  return (
    <div>
      <h2>Carrito de Compras</h2>
      <div>
        {cart.map((product) => (
            <div>
                <img src={product.img} alt={product.name} style={{ width: '100px', height: '100px' }} />
                <p>Nombre: {product.name}</p>
                <p>Precio: ${product.price.toFixed(2)}</p>
                <p>Cantidad: {product.quantity}</p>
            </div>
        ))
        }
      </div>
    </div>
  )
}

export default Cart
