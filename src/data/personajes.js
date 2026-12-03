// Personajes de Guardianes del Alba, escritos para quien aún no ha leído el libro:
// quiénes son y cómo son, sin destinos ni giros. Las imágenes son las referencias del autor.
import { img } from "./imagenes";

export const GRUPOS = [
  {
    id: "guardianes",
    titulo: "Los tres que dan nombre al libro",
    intro: "Un muchacho del Norte, una Lumien de Aeloria y un anciano con una llama en el bastón.",
    ids: ["arkenor", "meibel", "pirocles"],
  },
  {
    id: "compania",
    titulo: "Los que caminan con ellos",
    intro: "Jinetes del Norte y del Sur, un Sacrum y una superviviente de Verath.",
    ids: ["erzeol", "selvar", "sarana", "caelum", "darian", "rheos", "rosan", "tager"],
  },
  {
    id: "guardaclaros",
    titulo: "Los Guardaclaros",
    intro: "Lumien que decidieron cruzar al mundo de los hombres. Aldric, Sylne y Veran salen al camino juntos.",
    ids: ["aldric", "sylne", "veran"],
  },
  {
    id: "ninos",
    titulo: "Los que escuchan",
    intro: "Cuatro niños, un valle escondido y una historia que tardará en terminar.",
    ids: ["ninos"],
  },
];

const P = (id, datos) => ({
  id,
  imagen: img(id),
  miniatura: img(`${id}-sm`),
  ...datos,
});

export const PERSONAJES = [
  P("arkenor", {
    nombre: "Arkenor",
    apodo: "Escudo del Alba",
    resumen: "Un muchacho del río helado, criado entre jinetes.",
    alt: "Arkenor, con armadura oscura y capa de pieles, ante unas montañas nevadas al atardecer",
    datos: [
      ["Origen", "Rígvorn, uno de los cuatro pueblos del Norte"],
      ["Criado en", "Vardhenn, entre los jinetes"],
      ["Caballo", "Brann"],
    ],
    texto: [
      "Nació en Rígvorn y creció en Vardhenn, donde aprendió a montar, a mandar y a hablar poco. Aguanta lo que le toca sin quejarse y sin soltarlo.",
      "Lleva la espada de su padre y una frase suya que no ha dejado de repetirse por dentro.",
    ],
    cita: "No siempre se sabe. Pero si mantienes tu corazón firme... lo descubrirás cuando llegue.",
    citaDe: "Su padre",
  }),
  P("meibel", {
    nombre: "Meibel",
    apodo: "Luz Indómita",
    resumen: "Luminaria de Aeloria, de cabello plateado y ojos serenos.",
    alt: "Meibel, de cabello blanco y armadura clara, con una luz entre las manos en un bosque de ruinas",
    datos: [
      ["Pueblo", "Lumien, de Aeloria"],
      ["Clase", "Luminaria"],
      ["Linaje", "Descendiente de Leibel, cofundadora de los Guardaclaros"],
    ],
    texto: [
      "Camina descalza por la piedra templada de Aeloria y empieza cada día llevando un cuenco de esencia Lumien entre las manos. Su luz no se parece a la de nadie.",
      "Es la única de su pueblo con aptitud para las cuatro clases Lumien, algo que no se veía desde hacía mucho.",
    ],
  }),
  P("pirocles", {
    nombre: "Pirocles",
    apodo: "Llama Eterna",
    resumen: "Un anciano de túnica roja y bastón encendido.",
    alt: "Pirocles, anciano de barba blanca y túnica roja con bordados dorados, sostiene un bastón con una llama",
    datos: [
      ["También llamado", "El Caminante sin Tiempo"],
      ["Lleva", "Un bastón con una llama que nunca se apaga"],
      ["Debilidad", "Las galletas de miel"],
    ],
    texto: [
      "Túnica roja con bordados dorados y una llama en el bastón que cura en lugar de quemar. Tiene humor de niño, es despistado con lo cotidiano y no soporta que le llamen Maese.",
      "Aparece donde hace falta, sin que nadie lo llame. Los Lumien inclinan la cabeza ante él sin saber por qué. Quién es de verdad lo deja el libro a medias, a propósito.",
    ],
  }),
  P("erzeol", {
    nombre: "Erzeol",
    apodo: "Jinete de Vardhenn",
    resumen: "El mejor amigo de Arkenor, incapaz de quedarse callado.",
    alt: "Erzeol, joven jinete con capa de pieles y armadura, en una llanura nevada",
    datos: [
      ["Origen", "Vardhenn"],
      ["Es hijo de", "Erzon, capitán de los jinetes"],
    ],
    texto: [
      "Hijo del capitán de Vardhenn y amigo de Arkenor desde que este llegó siendo un niño. Bromea a todas horas, defiende a los suyos sin pensárselo y está aprendiendo a mandar con menos palabras de las que le gustaría.",
    ],
  }),
  P("selvar", {
    nombre: "Selvar",
    apodo: "Guardián del Umbral",
    resumen: "Un Sacrum de pasos sin ruido.",
    alt: "Selvar, Sacrum de barba oscura, con un bastón ritual rematado por un cráneo, entre ruinas al atardecer",
    datos: [
      ["Pueblo", "Sacrum"],
      ["Senda", "Guardián del Umbral"],
    ],
    texto: [
      "Habla poco y con una calma que parece más antigua que él. Sus pasos no hacen ruido; sus palabras, sí. Es quien le explica a Arkenor qué es el Umbral y por qué importa.",
    ],
    cita: "La Sombra se alimenta de los que viven mirando siempre al mismo recuerdo.",
    citaDe: "Selvar",
  }),
  P("sarana", {
    nombre: "Sarana",
    apodo: "Superviviente de Verath",
    resumen: "Directa, cazadora, de las que no piden permiso.",
    alt: "Sarana, de pelo oscuro trenzado y ropa de viaje gastada, sobre un camino de tierra al atardecer",
    datos: [
      ["Origen", "Verath, un pueblo pequeño de las tierras del centro"],
      ["Sabe", "Cazar"],
    ],
    texto: [
      "Viene de un pueblo pequeño, cerca de las rutas del este, que ya no existe. Caza para comer y habla sin rodeos.",
    ],
  }),
  P("caelum", {
    nombre: "Caelum",
    apodo: "Capitán de los hombres del Sur",
    resumen: "El más alto de los cinco jinetes del Sur.",
    alt: "Caelum, hombre de barba y coleta con capa roja y armadura, ante una ciudad amurallada del Sur",
    datos: [
      ["Origen", "Kaldareth, el gran reino del Sur"],
      ["Viaja con", "Cuatro jinetes del Sur"],
    ],
    texto: [
      "El más alto de los cinco, de constitución firme y mirada serena. Habla poco, y cuando lo hace se le escucha. Tiene familia en Kaldareth y a un muchacho a su cargo.",
    ],
  }),
  P("darian", {
    nombre: "Darian",
    apodo: "El de la cicatriz",
    resumen: "El más hablador y observador de los jinetes del Sur.",
    alt: "Darian, de cabello oscuro rizado y cicatriz en la mejilla, con capa roja ante un pueblo del Sur",
    datos: [
      ["Origen", "El Sur"],
      ["Señal", "Una cicatriz que le cruza la mejilla"],
    ],
    texto: [
      "Curioso por naturaleza. Hace la pregunta directa justo en el momento oportuno y no duda en interrumpir a Erzeol cuando este exagera una batalla.",
    ],
  }),
  P("rheos", {
    nombre: "Rheos",
    apodo: "Sin filtros",
    resumen: "Sonríe de medio lado y no se calla nada.",
    alt: "Rheos, de barba corta y sonrisa de medio lado, con capa roja entre campos dorados del Sur",
    datos: [
      ["Origen", "El Sur"],
    ],
    texto: [
      "Sonrisa de medio lado y ninguna prisa por callarse. Habla sin filtros y sin malicia: lo que piensa, tal cual.",
    ],
  }),
  P("rosan", {
    nombre: "Rosan",
    apodo: "El más callado",
    resumen: "Casi nunca habla.",
    alt: "Rosan, de cabello oscuro y barba corta, con capa roja ante unas murallas del Sur",
    datos: [
      ["Origen", "El Sur"],
    ],
    texto: [
      "Habla tan poco que, cuando se adelanta para decir algo, todos lo miran.",
    ],
  }),
  P("tager", {
    nombre: "Tager",
    apodo: "El más joven",
    resumen: "Dieciséis años y la mirada puesta en su capitán.",
    alt: "Tager, un muchacho de pelo rizado y armadura gastada, sentado junto a una hoguera y una tienda",
    datos: [
      ["Edad", "Dieciséis años"],
      ["Origen", "Kaldareth, el Sur"],
    ],
    texto: [
      "Viaja con los jinetes del Sur porque su padre lo encomendó a Caelum, que era su amigo. Mira a su capitán de reojo antes de hablar, y a los demás con una curiosidad que no sabe disimular.",
    ],
  }),
  P("aldric", {
    nombre: "Aldric",
    apodo: "El más anciano de los Guardaclaros",
    resumen: "Más de cien años de camino y pocas palabras.",
    alt: "Aldric, Guardaclaro de pelo largo blanco y capa clara con bordados dorados, en un bosque con ruinas",
    datos: [
      ["Pueblo", "Lumien"],
      ["Clase", "Guardaclaro"],
      ["Edad", "Más de cien años, con aspecto de cincuenta"],
    ],
    texto: [
      "Pelo blanco y ojos azules. Lleva más de un siglo entre los Guardaclaros y no gasta palabras donde basta un gesto de cabeza.",
    ],
  }),
  P("sylne", {
    nombre: "Sylne",
    apodo: "La más joven de los tres",
    resumen: "Cabello plateado y mucha curiosidad.",
    alt: "Sylne, Guardaclaro de cabello plateado trenzado y capa clara, en un bosque con ruinas",
    datos: [
      ["Pueblo", "Lumien"],
      ["Clase", "Guardaclaro"],
    ],
    texto: [
      "Cabello plateado, dorado en las puntas, recogido en una trenza sencilla. Lo mira todo con curiosidad y pregunta de frente.",
    ],
  }),
  P("veran", {
    nombre: "Veran",
    apodo: "El Guardaclaro silencioso",
    resumen: "Joven, de ojos verde claro y pocas palabras.",
    alt: "Veran, joven Guardaclaro de cabello rubio y capa clara, en un bosque con ruinas",
    datos: [
      ["Pueblo", "Lumien"],
      ["Clase", "Guardaclaro"],
    ],
    texto: [
      "El más callado de los tres. Camina sin llamar la atención y escucha más de lo que habla.",
    ],
  }),
  {
    id: "ninos",
    imagen: img("ninos"),
    miniatura: img("ninos"),
    nombre: "Noa, Ilian, Tarek y Milen",
    apodo: "Los niños de Brimholt",
    resumen: "Cuatro niños que siguen el viento hasta una grieta en la roca.",
    alt: "Cuatro niños con capas y mochilas ante dos grandes estatuas cubiertas de hiedra, al pie de una escalera de piedra",
    datos: [
      ["Pueblo", "Brimholt, junto al bosque"],
      ["Encuentran", "Un valle escondido de estatuas rotas"],
    ],
    individuos: [
      ["Noa", "La más observadora y reflexiva. Dice: «Si entramos, entramos juntos.» Hará la pregunta más importante."],
      ["Ilian", "El más audaz. Siempre el primero en correr, trepar y proponer entrar donde no deben."],
      ["Tarek", "El más serio. Se pone entre el anciano y los demás la primera vez, y observa más de lo que habla."],
      ["Milen", "El más pequeño. Tropieza con cada raíz, no admite el cansancio y es el más emocional."],
    ],
    texto: [
      "Para los adultos de Brimholt, el bosque es leña y un atajo hacia los campos. Para estos cuatro es otro mundo, y un día el viento les enseña dónde empieza.",
    ],
  },
];

export function buscarPersonaje(id) {
  return PERSONAJES.find((p) => p.id === id);
}
