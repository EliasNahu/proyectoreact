import ItemCount from './ItemCount.jsx'
import { Container , Row , Col , Badge } from 'react-bootstrap'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'


function ItemDetail({ producto }) {
  const { addProductInCart } = useContext(CartContext);

  const addToCart = (count) => {
    const newProduct = { ...producto, quantity: count }

    addProductInCart(newProduct)
  }

  return (
    <Container className="my-4">
      <Row className="g-4 align-items-start">
        <Col xs={12} md={6}>
          <img
            src={producto.img}
            alt={producto.name}
            className="img-fluid rounded shadow-sm w-100"
            style={{ aspectRatio: '6/5', objectFit: 'cover' , maxHeight: '400px' }}
          />
        </Col>

        <Col xs={12} md={6}>
          <Badge bg="secondary" className="mb-2">{producto.category}</Badge>
          <h2>{producto.name}</h2>
          <p className="fs-3 fw-bold">${producto.price.toFixed(2)}</p>
          <p>{producto.description}</p>
          <p className="text-muted">Stock disponible: {producto.stock}</p>
          <ItemCount stock={producto.stock} addToCart={addToCart} />
        </Col>
      </Row>
    </Container>
  )
}

export default ItemDetail