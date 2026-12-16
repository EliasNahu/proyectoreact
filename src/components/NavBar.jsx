import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Button from "react-bootstrap/Button";
import CartWidget from "./CartWidget";
import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await logout();
    navigate("/");
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          A Gabarda
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-lg-auto">
            <Nav.Link as={NavLink} to="/">
              Home
            </Nav.Link>
            <NavDropdown title="Categorías" id="basic-nav-dropdown" align="end">
              <NavDropdown.Item as={Link} to="/category/damas">
                Damas
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/category/caballeros">
                Caballeros
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <div className="my-2 my-lg-0 d-flex align-items-center gap-3">
            {user ? (
              <>
                <span className="small text-muted">{user.email}</span>
                <Button variant="outline-dark" size="sm" onClick={cerrarSesion}>
                  Salir
                </Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline-dark" size="sm">
                  Ingresar
                </Button>
                <Button as={Link} to="/register" variant="dark" size="sm">
                  Registrarse
                </Button>
              </>
            )}
            <CartWidget />
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
