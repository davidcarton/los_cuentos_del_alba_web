import { Link } from "react-router-dom";
import { LIBRO } from "../data/libro";
import { Simbolo } from "./Simbolo";
import "../styles/pie.css";

function Footer() {
  return (
    <footer className="pie">
      <div className="pie__interior contenedor">
        <div className="pie__marca">
          <Simbolo tam="medio" />
          <p>
            {LIBRO.titulo}
            <span>{LIBRO.subtitulo}</span>
          </p>
        </div>
        <nav className="pie__enlaces" aria-label="Pie de página">
          <Link to="/el-libro">El libro</Link>
          <Link to="/personajes">Personajes</Link>
          <Link to="/terra-oblita">Terra Oblita</Link>
          <Link to="/leer">Leer</Link>
        </nav>
        <p className="pie__legal">
          © {new Date().getFullYear()} {LIBRO.autor}. Todos los derechos
          reservados. Las imágenes de personajes son referencias del autor.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
