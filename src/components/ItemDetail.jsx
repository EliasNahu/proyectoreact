import ItemCount from "./ItemCount.jsx";
import { Container, Row, Col, Badge, Alert } from "react-bootstrap";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";

function ItemDetail({ producto }) {
  const { addItem, cart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const inCart = cart.find((p) => p.id === producto.id)?.quantity ?? 0;
  const available = producto.stock - inCart;

  const addToCart = (count) => {
    addItem(producto, count);
    setAdded(true);
  };

  return (
    <Container className="my-4">
      <Row className="g-4 align-items-start">
        <Col xs={12} md={6}>
          <img
            src={producto.img}
            alt={producto.name}
            className="img-fluid rounded shadow-sm w-100"
            style={{
              aspectRatio: "6/5",
              objectFit: "cover",
              maxHeight: "400px",
            }}
          />
        </Col>

        <Col xs={12} md={6}>
          <Badge bg="secondary" className="mb-2">
            {producto.category}
          </Badge>
          <h2>{producto.name}</h2>
          <p className="fs-3 fw-bold">${producto.price.toFixed(2)}</p>
          <p>{producto.description}</p>
          <p className="text-muted">Stock disponible: {producto.stock}</p>
          {inCart > 0 && (
            <p className="text-muted">Ya tienes {inCart} en el carrito</p>
          )}

          {available === 0 ? (
            <>
              <Alert variant="warning">
                Ya tienes en el carrito todo el stock disponible de este
                producto.
              </Alert>
              <Link className="btn btn-success" to="/cart">
                Ir al carrito
              </Link>
            </>
          ) : added ? (
            <div className="d-flex gap-2">
              <Link className="btn btn-success" to="/cart">
                Terminar mi compra
              </Link>
              <Link className="btn btn-outline-secondary" to="/">
                Seguir comprando
              </Link>
            </div>
          ) : (
            <ItemCount stock={available} addToCart={addToCart} />
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default ItemDetail;
