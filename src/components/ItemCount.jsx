import { useState } from "react";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import { Link } from "react-router-dom";

function ItemCount({ initialCount = 1, stock, addToCart }) {
  const [count, setCount] = useState(initialCount);

    return (
    <div className="d-flex flex-wrap gap-2">
      <ButtonGroup>
        <Button
          variant="outline-danger"
          onClick={() => setCount(count - 1)}
          disabled={count <= 1}
        >
          -
        </Button>
        <Button variant="light" disabled className="px-4 fw-bold">
          {count}
        </Button>
        <Button
          variant="outline-success"
          onClick={() => setCount(count + 1)}
          disabled={count >= stock}
        >
          +
        </Button>
      </ButtonGroup>
      <Button onClick={() => addToCart(count)} disabled={stock === 0}>
        Agregar al carrito
      </Button>
      <Button as={Link} to="/" variant="outline-secondary">
        Volver al inicio
      </Button>
    </div>
  );
}
export default ItemCount;
