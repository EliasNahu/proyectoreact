import { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";

  const [data, setData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const registrarse = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !data.email.trim() ||
      !data.password.trim() ||
      !data.confirmPassword.trim()
    ) {
      setError("Completá todos los datos.");
      return;
    }

    if (data.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (data.password !== data.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);
    try {
      await register(data.email, data.password);
      // Firebase deja al usuario logueado automáticamente después de registrarse
      navigate(from, { replace: true });
    } catch (err) {
      console.log(err);
      if (err.code === "auth/email-already-in-use") {
        setError("Ese email ya está registrado.");
      } else if (err.code === "auth/invalid-email") {
        setError("Ingresá un email válido.");
      } else if (err.code === "auth/weak-password") {
        setError("La contraseña es muy débil.");
      } else {
        setError("No se pudo crear la cuenta. Intentá nuevamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5" style={{ maxWidth: "500px" }}>
      <Card className="shadow border-0 p-4">
        <h2>Crear cuenta</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={registrarse}>
          <Form.Group className="mb-3" controlId="registerEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="registerPassword">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={data.password}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="registerConfirmPassword">
            <Form.Label>Repetir contraseña</Form.Label>
            <Form.Control
              type="password"
              name="confirmPassword"
              value={data.confirmPassword}
              onChange={handleChange}
            />
          </Form.Group>

          <Button
            type="submit"
            variant="success"
            className="w-100"
            disabled={loading}
          >
            {loading ? "Creando cuenta..." : "Registrarme"}
          </Button>
        </Form>

        <p className="mt-3 mb-0 text-center">
          ¿Ya tenés cuenta?{" "}
          <Link to="/login" state={{ from }}>
            Iniciá sesión
          </Link>
        </p>
      </Card>
    </Container>
  );
};

export default Register;
