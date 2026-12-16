import { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Si vino redirigido desde el checkout, después del login vuelve ahí
  const from = location.state?.from || "/";

  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setError("");

    if (!data.email.trim() || !data.password.trim()) {
      setError("Completá el email y la contraseña.");
      return;
    }

    setLoading(true);
    try {
      await login(data.email, data.password);
      navigate(from, { replace: true });
    } catch (err) {
      console.log(err);
      // Firebase devuelve un código según el tipo de error
      if (err.code === "auth/invalid-credential") {
        setError("Email o contraseña incorrectos.");
      } else if (err.code === "auth/invalid-email") {
        setError("Ingresá un email válido.");
      } else {
        setError("No se pudo iniciar sesión. Intentá nuevamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5" style={{ maxWidth: "500px" }}>
      <Card className="shadow border-0 p-4">
        <h2>Iniciar sesión</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={iniciarSesion}>
          <Form.Group className="mb-3" controlId="loginEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="loginPassword">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={data.password}
              onChange={handleChange}
            />
          </Form.Group>

          <Button
            type="submit"
            variant="success"
            className="w-100"
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </Button>
        </Form>

        <p className="mt-3 mb-0 text-center">
          ¿No tenés cuenta?{" "}
          <Link to="/register" state={{ from }}>
            Registrate
          </Link>
        </p>
      </Card>
    </Container>
  );
};

export default Login;
