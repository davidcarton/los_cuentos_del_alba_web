import { Divisor } from "../components/Ornamentos";
import { CODICE, HORAS } from "../data/mundo";
import { CITAS } from "../data/libro";
import "../styles/mundo.css";

function Entradas({ entradas }) {
  return (
    <dl className="entradas">
      {entradas.map((e) => (
        <div key={e.nombre} className="entradas__item">
          <dt>{e.nombre}</dt>
          <dd>{e.texto}</dd>
        </div>
      ))}
    </dl>
  );
}

function Criaturas({ entradas }) {
  return (
    <ul className="criaturas">
      {entradas.map((e) => (
        <li key={e.nombre} className="criatura">
          <img
            src={e.imagen}
            alt={`${e.nombre}, criatura de la Sombra`}
            width="700"
            height="1244"
            loading="lazy"
          />
          <div className="criatura__texto">
            <h4>{e.nombre}</h4>
            <p>{e.texto}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function TerraOblita() {
  return (
    <article>
      <header className="pagina__cabecera">
        <h1 className="pagina__titulo">Terra Oblita</h1>
        <p className="pagina__intro">
          El mundo donde ocurre la historia, sin giros ni destinos. Se puede
          leer antes que el libro.
        </p>
      </header>

      <section className="apertura seccion">
        <div className="contenedor apertura__interior">
          <blockquote className="apertura__cita">{CITAS.luz[0]}</blockquote>
          <p className="apertura__autor">Palabras del anciano, capítulo I.</p>
        </div>
      </section>

      {CODICE.map((sec) => {
        const conImagen = sec.entradas.filter((e) => e.imagen);
        const sinImagen = sec.entradas.filter((e) => !e.imagen);
        return (
          <section
            key={sec.id}
            id={sec.id}
            className={`codice codice--${sec.id} seccion`}
            aria-labelledby={`t-${sec.id}`}
          >
            <div className="contenedor">
              <Divisor className="codice__divisor" />
              <h2 id={`t-${sec.id}`} className="seccion__titulo codice__titulo">
                {sec.titulo}
              </h2>
              <Entradas entradas={sinImagen} />
              {conImagen.length > 0 && (
                <>
                  <h3 className="codice__subtitulo">Rostros de la Sombra</h3>
                  <Criaturas entradas={conImagen} />
                </>
              )}
            </div>
          </section>
        );
      })}

      <section className="horas seccion">
        <div className="contenedor">
          <Divisor className="codice__divisor" />
          <h2 className="seccion__titulo codice__titulo">Las horas del día</h2>
          <ol className="horas__lista">
            {HORAS.map(([nombre, texto]) => (
              <li key={nombre}>
                <strong>{nombre}</strong>
                <span>{texto}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </article>
  );
}

export default TerraOblita;
