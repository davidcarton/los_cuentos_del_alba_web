import { Link } from "react-router-dom";
import BuyButtons from "./BuyButtons";
import { LIBRO } from "../data/libro";
import portada from "../assets/portada.jpg";
import portadaPequena from "../assets/portada-480.jpg";
import ambiente from "../assets/ui/fondo-valle.jpg";
import "../styles/hero-inicio.css";

function Hero() {
  return (
    <section className="hero">
      <div
        className="hero__ambiente"
        style={{ backgroundImage: `url(${ambiente})` }}
        aria-hidden="true"
      />
      <div className="hero__interior contenedor">
        <div className="hero__texto">
          <h1 className="hero__titular">
            <span className="solo-lector">
              {LIBRO.titulo}. {LIBRO.subtitulo}.{" "}
            </span>
            Se alzaron no por gloria, sino por aquello que aún merecía ser
            protegido.
          </h1>
          <p className="hero__gancho">
            Cuatro niños de Brimholt cruzan una grieta en la roca y llegan a un
            valle de estatuas rotas. Allí, un anciano les cuenta quiénes fueron.
          </p>
          <BuyButtons />
          <p className="hero__nota">
            Novela de fantasía. {LIBRO.edicion.split(",")[0]}, {LIBRO.paginas}{" "}
            páginas.{" "}
            <Link to="/leer" className="enlace">
              Leer las primeras páginas
            </Link>
          </p>
        </div>

        <figure className="hero__portada">
          <span className="hero__marco" aria-hidden="true" />
          <img
            src={portada}
            srcSet={`${portadaPequena} 480w, ${portada} 900w`}
            sizes="(max-width: 720px) 14rem, 26rem"
            width="900"
            height="1351"
            alt="Portada de Los Cuentos del Alba: cuatro niños caminan hacia un valle donde una estatua enorme mira el amanecer"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}

export default Hero;
