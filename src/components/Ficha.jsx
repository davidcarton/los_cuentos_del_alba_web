import { LIBRO } from "../data/libro";

// Datos objetivos del libro. Cada formato lleva su ISBN y su enlace de compra.
function Ficha() {
  return (
    <dl className="ficha">
      <div className="ficha__fila">
        <dt>Título</dt>
        <dd>
          {LIBRO.titulo}. {LIBRO.subtitulo}
        </dd>
      </div>
      <div className="ficha__fila">
        <dt>Autor</dt>
        <dd>{LIBRO.autor}</dd>
      </div>
      <div className="ficha__fila">
        <dt>Edición</dt>
        <dd>{LIBRO.edicion}</dd>
      </div>
      <div className="ficha__fila">
        <dt>Extensión</dt>
        <dd>{LIBRO.paginas} páginas: prólogo y 32 capítulos</dd>
      </div>
      <div className="ficha__fila">
        <dt>Idioma</dt>
        <dd>{LIBRO.idioma}</dd>
      </div>
      {LIBRO.formatos.map((f) => (
        <div className="ficha__fila" key={f.id}>
          <dt>{f.nombre}</dt>
          <dd>
            <span className="ficha__isbn">ISBN {f.isbn}</span>
            <a
              className="btn btn--secundario ficha__boton"
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Comprar en Amazon
            </a>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default Ficha;
