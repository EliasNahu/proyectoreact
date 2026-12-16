import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../services/firebase";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const Checkout = () => {
  const { cart, totalPrice, clear } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  // Datos del comprador (el email se completa solo con el del usuario logueado)
  const [buyer, setBuyer] = useState({
    name: "",
    lastname: "",
    phone: "",
    email: user.email,
  });
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Guarda lo que el usuario escribe en cada input (usamos el name del input)
  const handleChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const finalizarCompra = async (e) => {
    e.preventDefault();
    setError("");

    // Validamos que no haya campos vacíos
    if (
      !buyer.name.trim() ||
      !buyer.lastname.trim() ||
      !buyer.phone.trim() ||
      !buyer.email.trim()
    ) {
      setError("Completá todos los datos.");
      return;
    }

    // Validación simple del email
    if (!buyer.email.includes("@")) {
      setError("Ingresá un email válido.");
      return;
    }

    setLoading(true);
    try {
      // Armamos la orden
      const order = {
        comprador: buyer,
        usuario: {
          // es quién hizo la compra (sale de Firebase Auth)
          uid: user.uid,
          email: user.email,
        },
        compra: cart.map((product) => ({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: product.quantity,
        })),
        total: totalPrice(),
        fecha: serverTimestamp(),
      };

      // La guardamos en la colección "orders" de Firebase
      const response = await addDoc(collection(db, "orders"), order);

      // Guardamos el id para mostrarlo y vaciamos el carrito
      setOrderId(response.id);
      clear();
    } catch (err) {
      console.log(err);
      setError("No se pudo generar la orden. Intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  // Si ya se generó la orden, mostramos el agradecimiento
  // (va primero porque clear() deja el carrito vacío)
  if (orderId) {
    return (
      <Container className="my-5 text-center" style={{ maxWidth: "600px" }}>
        <h2>¡Muchas gracias por tu compra!</h2>
        <Alert variant="success" className="mt-3">
          Tu compra fue registrada correctamente.
        </Alert>
        <p>El id de tu orden es:</p>
        <strong>{orderId}</strong>
        <div className="mt-4">
          <Button as={Link} to="/" variant="dark">
            Volver al inicio
          </Button>
        </div>
      </Container>
    );
  }

  // Si no hay productos en el carrito
  if (cart.length === 0) {
    return (
      <div className="text-center mt-5">
        <h2>Tu carrito está vacío</h2>
        <Button as={Link} to="/" variant="dark" className="mt-3">
          Volver a la tienda
        </Button>
      </div>
    );
  }

  return (
    <Container className="my-5" style={{ maxWidth: "600px" }}>
      <Card className="shadow border-0 p-4">
        <h2>Finalizar compra</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={finalizarCompra}>
          <Form.Group className="mb-3" controlId="buyerName">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={buyer.name}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="buyerLastname">
            <Form.Label>Apellido</Form.Label>
            <Form.Control
              type="text"
              name="lastname"
              value={buyer.lastname}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="buyerPhone">
            <Form.Label>Teléfono</Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              value={buyer.phone}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="buyerEmail">
            <Form.Label>Email</Form.Label>
            {/* readOnly porque es el email de la cuenta con la que se inicia sesión*/}
            <Form.Control
              type="email"
              name="email"
              value={buyer.email}
              readOnly
            />
          </Form.Group>

          <hr />
          <h5>Resumen de compra</h5>
          {cart.map((product) => (
            <div key={product.id} className="d-flex justify-content-between">
              <span>
                {product.name} x {product.quantity}
              </span>
              <span>${(product.price * product.quantity).toFixed(2)}</span>
            </div>
          ))}
          <h4 className="my-3">Total: ${totalPrice().toFixed(2)}</h4>

          <Button
            type="submit"
            variant="success"
            className="w-100"
            disabled={loading}
          >
            {loading ? "Procesando compra..." : "Confirmar compra"}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Checkout;
