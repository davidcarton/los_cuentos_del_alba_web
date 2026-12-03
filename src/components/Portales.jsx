import { Link } from "react-router-dom";
import { img } from "../data/imagenes";
import "../styles/portales.css";

const PUERTAS = [
  {
    a: "/el-libro",
    titulo: "El libro",
    texto: "De qué trata, sin destripes.",
    imagen: img("ninos"),
    pos: "50% 30%",
  },
  {
    a: "/personajes",
    titulo: "Personajes",
    texto: "Quién es quién, con las imágenes del autor.",
    imagen: img("pirocles"),
    pos: "50% 18%",
  },
  {
    a: "/terra-oblita",
    titulo: "Terra Oblita",
    texto: "Cómo es el mundo: la Luz, la Sombra y sus pueblos.",
    imagen: img("umbren"),
    pos: "50% 25%",
  },
  {
    a: "/leer",
    titulo: "Leer",
    texto: "Prólogo y primer capítulo, enteros.",
    papel: true,
  },
];

function Portales() {
  return (
    <section className="portales seccion">
      <ul className="portales__lista contenedor">
        {PUERTAS.map((p) => (
          <li key={p.a}>
            <Link
              to={p.a}
              className={`portal${p.papel ? " portal--papel" : ""}`}
            >
              {p.imagen && (
                <img
                  src={p.imagen}
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: p.pos }}
                />
              )}
              <span className="portal__texto">
                <span className="portal__titulo">{p.titulo}</span>
                <span className="portal__linea">{p.texto}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Portales;
