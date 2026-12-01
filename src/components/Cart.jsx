import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import Button from 'react-bootstrap/Button'
import { Link } from 'react-router-dom' 

const Cart = () => {
  const { cart , removeItem, clear , isInCart } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="text-center , mt-5 ">
        <h2>Carrito de Compras</h2>
        <img src="https://i.postimg.cc/cCDBx3X9/carrito-compras-vacio-estilo-3d-estado-vacio-431668-1937.avif" alt="Carrito vacío" style={{ width: '250px', height: '250px' }} />
        <h3>El carrito está vacío</h3>
        <Button as={Link} to="/" variant="primary" color="primary">
          Volver a la tienda
        </Button>
      </div>
    );
  }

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
                <Button onClick={() => removeItem(product.id)} variant="danger">
                  Eliminar
                </Button>
            </div>
        ))
      }
      <Button onClick={clear} variant="primary" color="primary">
          Vaciar Carrito
      </Button>
      </div>
    </div>
  )
}

export default Cart
