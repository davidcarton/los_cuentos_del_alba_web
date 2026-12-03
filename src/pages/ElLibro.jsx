import { Link } from "react-router-dom";
import BuyButtons from "../components/BuyButtons";
import Ficha from "../components/Ficha";
import { Divisor, Marco } from "../components/Ornamentos";
import { img } from "../data/imagenes";
import { CITAS } from "../data/libro";
import portada from "../assets/portada.jpg";
import "../styles/libro.css";

const LAMINAS = [
  ["lapiz-vii", "Capítulo VII", "Meibel"],
  ["lapiz-x", "Capítulo X", "Arkenor"],
  ["lapiz-xv", "Capítulo XV", "Armonía"],
  ["lapiz-xxiii", "Capítulo XXIII", "Pirocles"],
  ["lapiz-xxx", "Capítulo XXX", "La marcha"],
];

function ElLibro() {
  return (
    <article>
      <header className="pagina__cabecera">
        <h1 className="pagina__titulo">De qué trata</h1>
        <p className="pagina__intro">
          Lo justo para saber si te interesa. No hay destripes.
        </p>
      </header>

      <section className="sinopsis seccion">
        <div className="sinopsis__rejilla contenedor">
          <div className="sinopsis__texto">
            <p className="sinopsis__apertura">
              En Brimholt, cuatro niños siguen el viento por el bosque hasta una
              grieta entre las rocas. Al otro lado hay un valle escondido, lleno
              de estatuas rotas cubiertas de musgo, y un anciano que parece
              haberlos esperado.
            </p>
            <p>
              El anciano sabe quiénes fueron esas figuras de piedra y lo cuenta
              desde el principio, cuando antes del mundo solo existía una Luz.
              De ella nació Terra Oblita. De un anhelo torcido, la Sombra.
            </p>
            <p>
              Después la historia baja a la tierra. Un muchacho de los pueblos
              helados del Norte aprende a montar y a cargar con lo que le pesa.
              Una Lumien de Aeloria, la ciudad que ni de noche se apaga del
              todo, se enfrenta a una elección que no se parece a la de nadie.
              Un viejo de túnica roja, con una llama en la punta del bastón,
              aparece siempre donde hace falta y casi nunca dice por qué. Y en
              el Umbral, que une todo lo vivo con su origen, se abren grietas.
              De ellas sale algo que ya no recuerda lo que fue.
            </p>
            <p>
              Hay caminos largos, compañeros que se ganan despacio y aldeas que
              no se rinden. Hay un nombre, Guardianes del Alba, que nadie
              eligió. Y hay cuatro niños que escuchan y empiezan a notar que
              la historia también va con ellos.
            </p>
            <p className="sinopsis__cierre">
              Se alzaron no por gloria, sino por aquello que aún merecía ser
              protegido.
            </p>
            <div className="sinopsis__acciones">
              <BuyButtons />
              <Link to="/leer" className="enlace">
                Leer las primeras páginas
              </Link>
            </div>
          </div>

          <aside className="sinopsis__lateral">
            <Marco>
              <img
                src={portada}
                alt="Portada de Los Cuentos del Alba"
                width="900"
                height="1351"
              />
            </Marco>
          </aside>
        </div>
      </section>

      <section className="frases seccion" aria-labelledby="frases-titulo">
        <div className="frases__interior contenedor">
          <h2 id="frases-titulo" className="seccion__titulo">
            Del primer capítulo
          </h2>
          <ul className="frases__lista">
            {CITAS.sombra.map((c) => (
              <li key={c}>
                <blockquote>{c}</blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="forma seccion">
        <div className="forma__interior contenedor">
          <Divisor />
          <h2 className="seccion__titulo">Cómo se cuenta</h2>
          <p>
            Un prólogo y treinta y dos capítulos. El anciano cuenta la
            historia por tramos y, entre uno y otro, los niños preguntan lo
            que preguntarías tú: por qué, quién, qué pasó después.
          </p>
        </div>
      </section>

      <section className="laminas seccion" aria-labelledby="laminas-titulo">
        <div className="contenedor">
          <h2 id="laminas-titulo" className="seccion__titulo">
            Cinco ilustraciones a lápiz
          </h2>
          <p className="laminas__nota">
            Solo en la edición de tapa dura. Cada una abre un capítulo.
          </p>
        </div>
        <ul className="laminas__fila">
          {LAMINAS.map(([id, cap, tema]) => (
            <li key={id}>
              <figure>
                <img
                  src={img(id)}
                  alt={`Ilustración a lápiz del ${cap.toLowerCase()}: ${tema}`}
                  width="900"
                  height="1600"
                  loading="lazy"
                />
                <figcaption>
                  {cap}
                  <span>{tema}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="datos seccion">
        <div className="datos__interior contenedor">
          <h2 className="seccion__titulo">Ficha del libro</h2>
          <Ficha />
        </div>
      </section>
    </article>
  );
}

export default ElLibro;
