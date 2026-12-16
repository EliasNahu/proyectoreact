import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeItem, clear, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="text-center mt-5">
        <h2>Carrito de Compras</h2>
        <img
          src="https://i.postimg.cc/cCDBx3X9/carrito-compras-vacio-estilo-3d-estado-vacio-431668-1937.avif"
          alt="Carrito vacío"
          style={{ width: "250px", height: "250px" }}
        />
        <h3>El carrito está vacío</h3>
        <Button as={Link} to="/" variant="primary">
          Volver a la tienda
        </Button>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h2>Carrito de Compras</h2>

      {cart.map((product) => (
        <div key={product.id} className="d-flex align-items-center gap-3 my-3">
          <img
            src={product.img}
            alt={product.name}
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
          />
          <div className="flex-grow-1">
            <p className="mb-1 fw-bold">{product.name}</p>
            <p className="mb-1">Cantidad: {product.quantity}</p>
            <p className="mb-1">Precio unitario: ${product.price.toFixed(2)}</p>
            <p className="mb-0">
              Subtotal: ${(product.price * product.quantity).toFixed(2)}
            </p>
          </div>
          <Button onClick={() => removeItem(product.id)} variant="danger">
            Eliminar
          </Button>
        </div>
      ))}

      <h4 className="mt-4">Total: ${totalPrice().toFixed(2)}</h4>

      <div className="d-flex gap-2 mt-3">
        <Button onClick={clear} variant="outline-secondary">
          Vaciar Carrito
        </Button>
        <Button as={Link} to="/checkout" variant="success">
          Finalizar compra
        </Button>
      </div>
    </div>
  );
};

export default Cart;
