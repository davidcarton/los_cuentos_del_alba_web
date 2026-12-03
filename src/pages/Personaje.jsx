import { Link, Navigate, useParams } from "react-router-dom";
import BuyButtons from "../components/BuyButtons";
import { Divisor, Marco } from "../components/Ornamentos";
import { PERSONAJES, buscarPersonaje } from "../data/personajes";
import "../styles/personajes.css";

function Personaje() {
  const { id } = useParams();
  const p = buscarPersonaje(id);
  if (!p) return <Navigate to="/personajes" replace />;

  const i = PERSONAJES.indexOf(p);
  const anterior = PERSONAJES[(i - 1 + PERSONAJES.length) % PERSONAJES.length];
  const siguiente = PERSONAJES[(i + 1) % PERSONAJES.length];

  return (
    <article className="personaje">
      <div className="personaje__interior contenedor">
        <figure className="personaje__retrato">
          <Marco>
            <img src={p.imagen} alt={p.alt} width="900" height="1350" />
          </Marco>
        </figure>

        <div className="personaje__texto">
          <Link to="/personajes" className="personaje__volver enlace">
            Todos los personajes
          </Link>
          <h1 className="personaje__nombre">{p.nombre}</h1>
          <p className="personaje__apodo">{p.apodo}</p>
          <Divisor className="personaje__divisor" />

          {p.texto.map((t) => (
            <p key={t}>{t}</p>
          ))}

          {p.individuos && (
            <ul className="personaje__individuos">
              {p.individuos.map(([n, d]) => (
                <li key={n}>
                  <strong>{n}</strong> {d}
                </li>
              ))}
            </ul>
          )}

          {p.cita && (
            <blockquote className="personaje__cita">
              {p.cita}
              <footer>{p.citaDe}</footer>
            </blockquote>
          )}

          <dl className="personaje__datos">
            {p.datos.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <nav className="personaje__vecinos contenedor" aria-label="Otros personajes">
        <Link to={`/personajes/${anterior.id}`}>
          <span>Anterior</span>
          {anterior.nombre}
        </Link>
        <Link to={`/personajes/${siguiente.id}`} className="personaje__vecino--der">
          <span>Siguiente</span>
          {siguiente.nombre}
        </Link>
      </nav>

      <section className="personaje__cta seccion">
        <div className="contenedor">
          <h2 className="seccion__titulo">Conócelos en el libro</h2>
          <BuyButtons />
        </div>
      </section>
    </article>
  );
}

export default Personaje;
