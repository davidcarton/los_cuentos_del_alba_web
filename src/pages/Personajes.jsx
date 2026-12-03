import { Link } from "react-router-dom";
import { Divisor } from "../components/Ornamentos";
import { GRUPOS, buscarPersonaje } from "../data/personajes";
import "../styles/personajes.css";

function Tarjeta({ p, grande, ancha }) {
  return (
    <Link
      to={`/personajes/${p.id}`}
      className={`ficha-personaje${grande ? " ficha-personaje--grande" : ""}${ancha ? " ficha-personaje--ancha" : ""}`}
    >
      <img
        src={p.miniatura}
        alt={p.alt}
        loading="lazy"
        width="480"
        height="720"
      />
      <span className="ficha-personaje__texto">
        <span className="ficha-personaje__nombre">{p.nombre}</span>
        <span className="ficha-personaje__apodo">{p.apodo}</span>
      </span>
    </Link>
  );
}

function Personajes() {
  return (
    <article>
      <header className="pagina__cabecera">
        <h1 className="pagina__titulo">Personajes</h1>
        <p className="pagina__intro">
          Quién es quién en el libro. Se puede leer sin haberlo empezado: no hay
          destinos ni giros.
        </p>
      </header>

      {GRUPOS.map((g, i) => (
        <section key={g.id} className="grupo seccion" aria-labelledby={`g-${g.id}`}>
          <div className="contenedor">
            {i > 0 && <Divisor className="grupo__divisor" />}
            <h2 id={`g-${g.id}`} className="seccion__titulo">
              {g.titulo}
            </h2>
            <p className="grupo__intro">{g.intro}</p>
            <ul className={`grupo__rejilla${i === 0 ? " grupo__rejilla--tres" : ""}${g.ids.length === 1 ? " grupo__rejilla--una" : ""}`}>
              {g.ids.map((id) => (
                <li key={id}>
                  <Tarjeta p={buscarPersonaje(id)} grande={i === 0} ancha={g.ids.length === 1} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </article>
  );
}

export default Personajes;
