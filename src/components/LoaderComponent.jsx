import { Spinner } from "react-bootstrap";

const LoaderComponent = ({ text = "Cargando..." }) => {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center"
      style={{ height: "100vh" }}
    >
      <Spinner animation="border" role="status" />
      <span className="mt-2">{text}</span>
    </div>
  );
};

export default LoaderComponent;
