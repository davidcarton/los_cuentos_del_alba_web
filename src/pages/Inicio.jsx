import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Portales from "../components/Portales";
import Boletin from "../components/Boletin";
import BuyButtons from "../components/BuyButtons";
import { Divisor, Marco } from "../components/Ornamentos";
import { LIBRO } from "../data/libro";
import "../styles/inicio.css";

function Inicio() {
  return (
    <>
      <Hero />
      <Portales />

      <section className="leyenda seccion">
        <Marco className="leyenda__marco contenedor">
          <Divisor />
          <p className="leyenda__texto">
            Las leyendas hablan de almas que, en tiempos antiguos, se alzaron
            no por gloria, sino por aquello que aún merecía ser protegido. En
            las grietas de la noche, donde nacen las batallas invisibles, surge
            un eco que nunca muere: el Legado del Viento.
          </p>
          <p className="leyenda__texto leyenda__texto--menor">
            Los cuentos del Alba reúne historias de valor, fragilidad,
            sacrificio y esperanza. Aquí, la historia no solo se cuenta: se
            vive, se siente y guía el corazón hacia la luz que resiste incluso
            en la sombra más profunda.
          </p>
          <Link to="/el-libro" className="btn btn--secundario">
            De qué trata
          </Link>
        </Marco>
      </section>

      <section className="ediciones seccion">
        <div className="ediciones__interior contenedor">
          <h2 className="seccion__titulo">Tapa blanda o tapa dura</h2>
          <ul className="ediciones__lista">
            <li>
              <h3>Tapa blanda</h3>
              <p>
                {LIBRO.paginas} páginas: prólogo y treinta y dos capítulos.
              </p>
            </li>
            <li>
              <h3>Tapa dura</h3>
              <p>
                El mismo texto, más cinco ilustraciones a lápiz que no están en
                la blanda.
              </p>
            </li>
          </ul>
          <BuyButtons />
        </div>
      </section>

      <Boletin />
    </>
  );
}

export default Inicio;
