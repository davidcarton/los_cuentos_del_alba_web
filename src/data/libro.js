// Datos del libro: un único sitio para enlaces, ISBN y cifras.
export const LIBRO = {
  titulo: "Los Cuentos del Alba",
  subtitulo: "Guardianes del Alba",
  autor: "David Carton Herrán",
  edicion: "Primera edición, 2026",
  paginas: 382,
  idioma: "Español",
  formatos: [
    {
      id: "blanda",
      nombre: "Tapa blanda",
      isbn: "9798167306059",
      url: "https://amzn.eu/d/0iUEa8eK",
    },
    {
      id: "dura",
      nombre: "Tapa dura",
      isbn: "9798167207363",
      url: "https://amzn.eu/d/09fzuqvk",
    },
  ],
};

// Fragmentos del propio libro (capítulo I) que sirven de ventana al mundo.
export const CITAS = {
  luz: [
    "Antes de este mundo, antes de estas montañas y estos árboles y este viento que nos mueve el pelo, existía una Luz. No como la del sol, que se apaga cada noche. Una Luz que existía porque sí, sin que nadie la hubiera encendido ni pudiera apagarla.",
  ],
  sombra: [
    "Quería ser la fuente en lugar del río.",
    "Su luz se torció. No de golpe. Despacio, como todo lo que tarda en romperse.",
    "La Sombra no puede destruirse. Pero tampoco puede ganar, porque lo que torció no era suyo para empezar.",
  ],
};
