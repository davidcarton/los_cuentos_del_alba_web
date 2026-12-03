import BuyButtons from "../components/BuyButtons";
import { Divisor } from "../components/Ornamentos";
import bloques from "../data/primeras-paginas.json";
import "../styles/lectura.css";

function Lectura() {
  return (
    <article className="lectura">
      <header className="pagina__cabecera">
        <h1 className="pagina__titulo">Primeras páginas</h1>
        <p className="pagina__intro">
          El prólogo y el primer capítulo de Los Cuentos del Alba, enteros.
        </p>
      </header>

      <div className="hoja">
        {bloques.map((b, i) =>
          b.t === "h" ? (
            <h2 key={i} className="hoja__capitulo">
              {b.x}
            </h2>
          ) : (
            <p key={i}>{b.x}</p>
          ),
        )}
      </div>

      <aside className="lectura__fin seccion">
        <div className="contenedor">
          <Divisor />
          <h2 className="seccion__titulo">El libro sigue</h2>
          <p>Esto es solo el principio: quedan treinta y un capítulos.</p>
          <BuyButtons />
        </div>
      </aside>
    </article>
  );
}

export default Lectura;
