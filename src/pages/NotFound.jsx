import { Link } from "react-router-dom";
import { Simbolo } from "../components/Simbolo";

function NotFound() {
  return (
    <section className="pagina__cabecera" style={{ minHeight: "70vh" }}>
      <Simbolo tam="medio" className="simbolo--404" />
      <h1 className="pagina__titulo">Esta página no existe</h1>
      <p className="pagina__intro">
        Esa dirección no lleva a ninguna parte. Prueba desde el inicio.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link to="/" className="btn btn--principal">
          Volver al inicio
        </Link>
      </p>
    </section>
  );
}

export default NotFound;
