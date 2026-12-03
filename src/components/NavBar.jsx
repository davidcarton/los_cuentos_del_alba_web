import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LIBRO } from "../data/libro";
import { Simbolo } from "./Simbolo";
import "../styles/menu.css";

const PESTANAS = [
  ["/", "Inicio", true],
  ["/el-libro", "El libro"],
  ["/personajes", "Personajes"],
  ["/terra-oblita", "Terra Oblita"],
  ["/leer", "Leer"],
];

function NavBar() {
  const [fondo, setFondo] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const comprar = useRef(null);

  useEffect(() => {
    const alDesplazar = () => setFondo(window.scrollY > 24);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  // El desplegable "Comprar" se cierra al pulsar fuera o con Escape.
  useEffect(() => {
    const cerrar = () => {
      if (comprar.current) comprar.current.open = false;
    };
    const alPulsar = (e) => {
      if (comprar.current && !comprar.current.contains(e.target)) cerrar();
    };
    const alTeclear = (e) => {
      if (e.key === "Escape") {
        cerrar();
        setAbierto(false);
      }
    };
    document.addEventListener("pointerdown", alPulsar);
    document.addEventListener("keydown", alTeclear);
    return () => {
      document.removeEventListener("pointerdown", alPulsar);
      document.removeEventListener("keydown", alTeclear);
    };
  }, []);

  return (
    <header className={`nav${fondo || abierto ? " nav--fondo" : ""}`}>
      <div className="nav__interior contenedor">
        <Link to="/" className="nav__marca">
          <Simbolo />
          <span>{LIBRO.titulo}</span>
        </Link>

        <nav
          id="menu-principal"
          className={`nav__enlaces${abierto ? " nav__enlaces--abierto" : ""}`}
          aria-label="Principal"
          onClick={() => setAbierto(false)}
        >
          {PESTANAS.map(([ruta, texto, exacta]) => (
            <NavLink key={ruta} to={ruta} end={exacta}>
              {texto}
            </NavLink>
          ))}
        </nav>

        <details className="nav__comprar" ref={comprar}>
          <summary className="btn btn--principal nav__boton">Comprar</summary>
          <ul className="nav__opciones">
            {LIBRO.formatos.map((f) => (
              <li key={f.id}>
                <a href={f.url} target="_blank" rel="noopener noreferrer">
                  {f.nombre}
                </a>
              </li>
            ))}
          </ul>
        </details>

        <button
          type="button"
          className="nav__menu"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((a) => !a)}
        >
          Menú
        </button>
      </div>
    </header>
  );
}

export default NavBar;
