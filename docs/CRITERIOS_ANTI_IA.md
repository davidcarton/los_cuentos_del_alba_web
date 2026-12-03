# Criterios para que la web no parezca hecha por una IA

Lista de comprobación para revisar cualquier cambio de diseño o de texto. Resume los patrones que más se repiten en páginas generadas y lo que hace esta web en cada caso.

## Diseño

| Patrón típico | Qué hacemos aquí |
|---|---|
| Fondo crema con serif y acento terracota, o negro con un único acento ácido | Paleta propia: noche, bronce, oro viejo y carmesí, con texturas de piedra y pergamino. |
| Rejilla de tarjetas idénticas, mismo radio y misma sombra suave | Portales de tamaños distintos (7/5 y 5/7), esquinas rectas, marcos con filigrana. |
| Etiqueta en mayúsculas y espaciada sobre cada título | Sin etiquetas sobre los títulos. Solo `letter-spacing` leve en botones y marca. |
| Numeración 01/02/03 sin que haya secuencia | Solo se numera lo que es una secuencia: las horas del día en Terra Oblita. |
| Degradados decorativos, brillos, blobs | Los degradados son luz real (el valle del hero), no relleno. |
| Entradas con fundido y desplazamiento en cada sección | Una sola secuencia al cargar la cabecera (amanece el valle, aparece la portada). Lo demás solo responde al gesto: hover de botones y menú. |
| Una palabra del titular en cursiva o de otro color | Titulares en un único tono. |
| Flecha «→» en enlaces y botones, textos «Saber más» | Botones con verbos concretos: «Comprar tapa blanda», «Leer las primeras páginas». |
| Iconos genéricos en círculos | Sin iconos genéricos. El logotipo es el símbolo real que creó el autor. |
| Imágenes de stock o sin relación con el contenido | Solo imágenes del libro: portada, referencias de personajes, láminas a lápiz. |

Comprobaciones técnicas: contraste AA, foco visible, `prefers-reduced-motion`, `width` y `height` en imágenes, carga diferida bajo el pliegue, sin desbordamiento horizontal en móvil.

## Escritura (español)

Patrones a evitar y cómo se corrigen:

1. **Antítesis «no es X, sino Y»** y su variante «más que X, Y». Se usa como mucho una vez por página, y la titular del autor se respeta.
2. **Tríadas** («valor, fragilidad y sacrificio»). Mejor dos elementos, o cuatro, o uno concreto.
3. **Sustantivos abstractos** (esperanza, legado, viaje, tapiz, eco) sin imagen que los sostenga. Se sustituyen por un hecho: quién, qué hace, dónde.
4. **Frases de cierre sentenciosas** al final de cada párrafo.
5. **Gerundios de relleno** («aprendiendo a… descubriendo que…») y cadenas de oraciones con la misma longitud y ritmo.
6. **Rayas largas y dos puntos como muletilla**, y listas en las que todo mide lo mismo.
7. **Adjetivación solemne** («épico», «inolvidable», «sumergirse», «adentrarse») y frases de venta («una historia que te atrapará»).
8. **Metadiscurso** («lo que hay que saber», «cómo se cuenta», «lo que vas a encontrar»). Se dice directamente la cosa.
9. **Disculpas y avisos innecesarios** en vacíos y errores. Se explica qué pasó y qué hacer.

Reglas del proyecto, por encima de estas:

- Todo lo público se entiende sin haber leído el libro y no destripa nada.
- Pirocles como narrador no se dice. No se cuentan destinos de Arkenor, Meibel, Tager ni Selvar. Nada del libro 2.
- El texto de contracubierta es del autor y no se toca.
- Ante la duda sobre el canon, se queda lo ya publicado en el capítulo I o se pregunta.
