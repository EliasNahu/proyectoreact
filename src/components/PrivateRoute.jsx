import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";
import LoaderComponent from "./LoaderComponent";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  // Mientras Firebase comprueba la sesión, mostramos el loader
  if (loading) {
    return <LoaderComponent text="Verificando sesión..." />;
  }

  // Si no hay usuario, se muestra el aviso en la misma
  if (!user) {
    return (
      <Container className="my-5 text-center">
        <h2>Iniciá sesión para finalizar tu compra</h2>
        <p>Tus productos siguen guardados en el carrito.</p>
        <div className="d-flex justify-content-center gap-2">
          <Button
            as={Link}
            to="/login"
            state={{ from: location.pathname }}
            variant="success"
          >
            Ingresar
          </Button>
          <Button
            as={Link}
            to="/register"
            state={{ from: location.pathname }}
            variant="outline-dark"
          >
            Registrarme
          </Button>
        </div>
      </Container>
    );
  }

  // Si hay usuario, mostramos el checkout
  return children;
};

export default PrivateRoute;