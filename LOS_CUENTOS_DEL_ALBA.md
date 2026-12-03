# Los Cuentos del Alba — Web (referencia del proyecto)

Web del libro ya publicado. **Objetivo: que el visitante compre** (Amazon, tapa blanda o tapa dura). **Regla de contenido: nada de protagonistas ni giros en la parte pública**; eso vive detrás de la puerta "Después de leer".

## Stack y despliegue

- React 19 + Vite 7, `react-router-dom` 7 (**HashRouter**). Sin TypeScript, sin Tailwind, sin librerías de animación.
- `vite.config.js` fija `base: "/los_cuentos_del_alba_web/"`.
- Despliegue: GitHub Pages por Actions (`.github/workflows/deploy.yml`) en cada push a `main`. Remoto: `git@github.com:davidcarton/los_cuentos_del_alba_web.git`.
- Comandos: `npm run dev`, `npm run lint`, `npm run build`.

## Rutas (`src/App.jsx`)

Todas cuelgan de `Layout` (NavBar con pestañas + `<Outlet/>` + Footer).

| Ruta | Página | Contenido |
| --- | --- | --- |
| `/` | `Inicio` | Hero con portada y compra, cuatro puertas a las pestañas, texto de contraportada, ediciones, boletín (si está configurado) |
| `/el-libro` | `ElLibro` | "De qué trata" (sinopsis sin spoilers), temas, cómo se cuenta, las 5 ilustraciones a lápiz de la tapa dura, ficha con ISBN |
| `/personajes` | `Personajes` | Tarjetas por grupos, con la imagen de referencia de cada personaje |
| `/personajes/:id` | `Personaje` | Retrato grande, descripción, datos y anterior/siguiente |
| `/terra-oblita` | `TerraOblita` | La Luz, la Sombra (con sus criaturas ilustradas), pueblos, razas, horas del día |
| `/leer` | `Lectura` | Prólogo y capítulo I (`src/data/primeras-paginas.json`) |

Redirecciones por enlaces antiguos: `/primeras-paginas`→`/leer`, `/despues-de-leer`→`/personajes`, `/mundo` y `/codice`→`/terra-oblita`, `/heroes` y `/heroes/:id`→`/personajes`, `/vigilia`→`/`.

**Regla de contenido:** todo lo público debe poder leerse sin destripar. Las fichas de personaje cuentan quiénes son y cómo son, nunca qué les pasa (ni muertes, ni giros, ni la identidad del anciano narrador).

## Datos

- `src/data/libro.js`: `LIBRO` (título, autor, páginas, formatos con ISBN y URL de Amazon) y `CITAS` (frases literales del cap. I).
- `src/data/personajes.js`: `GRUPOS` y `PERSONAJES` (nombre, apodo, texto, datos, imagen). Las imágenes salen de `src/assets/img/<id>.jpg` (900 px) y `<id>-sm.jpg` (480 px) vía `src/data/imagenes.js`.
- `src/data/mundo.js`: `CODICE` (paráfrasis fiel del canon v3, con imágenes de criaturas) y `HORAS`.
- `src/data/primeras-paginas.json`: bloques `{ t: "h" | "p", x: texto }`. Si cambia el manuscrito, regenerar.
- Origen de las imágenes: `D:\David\Los Cuentos del Alba\referencias visuales` (personajes y criaturas), `ilustraciones` (láminas a lápiz) y `Otros\Contraportada_KDP.png` (los cuatro niños).

## Diseño ("fantasía épica")

- Tokens en `src/styles/tokens.css`: `--noche`, `--piedra`, `--oro`, `--oro-claro`, `--oro-viejo`, `--carmesi`, `--pergamino`, `--tinta`. Títulos en Marcellus, texto en Literata Variable.
- Logotipo (`src/components/Simbolo.jsx`): el símbolo que creó el autor para los Guardianes (espada, alas en forma de llama y círculo solar, que representa el Sol, es decir, la Luz). El libro no lo menciona, así que la web lo usa solo como logotipo y no lo explica en ningún texto. Imágenes con alfa en `src/assets/ui/simbolo-*` (se generaron a partir de su imagen original, con el fondo negro recortado). Se usa en la barra, el pie, la página 404, los iconos (`public/favicon-*.png`, `apple-touch-icon.png`) y `og.jpg`.
- Adornos en SVG (`src/components/Ornamentos.jsx`): `Divisor` (raya con rombo) y `Marco` con esquinas de filigrana. Botones con marco PNG de 9 cortes (`.btn`).
- Guía de revisión contra el aspecto de «hecho por IA», en diseño y en texto: `docs/CRITERIOS_ANTI_IA.md`.
- Un `.css` por zona; `base.css` lleva reset, botones, foco y `prefers-reduced-motion`.
- Se evita deliberadamente: texto con degradado, tarjetas de cristal, brasas, etiquetas en mayúsculas, animaciones de entrada por sección. Solo hay un momento animado: la cabecera al cargar.
- Rejilla: el relleno horizontal (`--gutter`) va en el contenedor exterior; `.contenedor` solo limita el ancho.
- En Windows las mayúsculas no distinguen archivos: no crear hojas de estilo que solo difieran del nombre de otra por mayúsculas.

## SEO

`index.html` lleva canonical, Open Graph y Twitter con URL absoluta (`public/og.jpg`) y JSON-LD `Book` con ambos ISBN y enlaces de Amazon.

## Pendientes

- Boletín: elegir proveedor (Formspree o Brevo), definir `VITE_BOLETIN_URL` en el workflow y añadir texto de privacidad (RGPD).
- Sección "El autor": aplazada por decisión del autor.
- Reseñas: no se muestran hasta que haya reseñas reales y citables.
- Mapa y más ilustraciones del mundo: en espera.
- Personajes sin imagen de referencia (Itheron, Helia, Orvath, Balira, Mordec…) no tienen ficha todavía.
- `graphify-out/` quedó obsoleto; regenerar con `graphify update .` o borrar.
