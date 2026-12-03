// Contenido de la pestaña "Terra Oblita": mundo, pueblos, razas y criaturas de la Sombra.
// Todo está escrito para que se pueda leer sin conocer la historia.
import { img } from "./imagenes";

export const CODICE = [
  {
    id: "luz",
    titulo: "La Luz",
    entradas: [
      {
        nombre: "Aurion",
        texto:
          "El Creador de Terra Oblita y origen de toda luz, vida y armonía. Dio forma al mundo como una creación perfecta, donde la oscuridad no tenía dominio.",
      },
      {
        nombre: "Los siete Aurelin",
        texto:
          "Luces primordiales emanadas de Aurion, cada una con una misión: Liriën (misericordia), Serad (coraje), Veralor (verdad), Elarin (sabiduría), Anarith (esperanza) y Caelia (creación). No son dioses independientes y no se perciben directamente, pero su influencia se siente en el mundo. El séptimo, Umbren, cayó.",
      },
      {
        nombre: "Los Ilumir",
        texto:
          "Seres de luz menores, algo así como ángeles de la guarda: uno por persona o lugar. Solo se ven en los pueblos Lumien. Descansan de día, despiertan al atardecer, velan durante la noche y se apagan al amanecer.",
      },
      {
        nombre: "El Umbral",
        texto:
          "El hilo que une a Aurion con todo lo que vive: las razas, los animales, los árboles, el agua, el aire y la tierra. Cuando se daña, el daño se extiende: el ganado se inquieta, los pájaros no anidan, los ríos cambian de color. Puede recuperarse, pero hay grietas tan antiguas que dejan una marca que no desaparece del todo.",
      },
    ],
  },
  {
    id: "sombra",
    titulo: "La Sombra",
    entradas: [
      {
        nombre: "Umbren",
        imagen: img("umbren"),
        texto:
          "Era el Anhelo. De los siete Aurelin, ninguno contempló la creación con más intensidad. Quiso ser origen, ser la fuente en lugar del río, y su anhelo se torció poco a poco hasta dejar un vacío con memoria. De esa caída nació la Sombra.",
      },
      {
        nombre: "Las grietas",
        texto:
          "Son heridas en el Umbral. No las abre la Sombra directamente, sino los propios habitantes de Terra Oblita, engañados por ella: por codicia, por desesperación, por ignorancia. Cuanto más antigua es una grieta, más organizada y peligrosa se vuelve la Sombra a su alrededor.",
      },
      {
        nombre: "Shardun",
        imagen: img("shardun"),
        texto:
          "Los más difíciles de combatir. Son oscuridad solidificada con forma de armadura y dos puntos rojos por ojos. Las armas normales no los hieren; solo la luz de Sacrum y Lumien los hace retroceder.",
      },
      {
        nombre: "Darmens",
        imagen: img("darmen"),
        texto:
          "Lumien corrompidos por la Sombra. Su luz se apaga y queda piel gris, cabello negro y humo oscuro alrededor. Conservan inteligencia y voluntad, y actúan como generales de sus ejércitos.",
      },
      {
        nombre: "Quebrados",
        imagen: img("quebrado"),
        texto:
          "Cuerpos con mutaciones grotescas: miembros alargados, garras enormes, mandíbulas imposibles. Son más peligrosos que los Despojados y pueden coordinarse en grupos, pero las armas convencionales los hieren.",
      },
      {
        nombre: "Despojados",
        imagen: img("despojados"),
        texto:
          "Antigua humanidad corrompida que vaga sin conciencia. Son los más numerosos y los más débiles, y responden a la llamada de la Sombra sin estrategia propia.",
      },
      {
        nombre: "Animales corrompidos",
        imagen: img("animales"),
        texto:
          "Lobos de pelaje ennegrecido, aves de alas retorcidas, criaturas que olvidaron lo que eran. Más grandes de lo normal y movidos por una violencia constante.",
      },
      {
        nombre: "Su mayor arma",
        texto:
          "Más que los monstruos, lo que mejor le sirve es convencer a los pueblos de que la esperanza no vale nada. Por eso los Guardianes del Alba no pelean solo contra criaturas: también contra la oscuridad que intenta crecer dentro de la gente.",
      },
    ],
  },
  {
    id: "pueblos",
    titulo: "Los pueblos",
    entradas: [
      {
        nombre: "El Norte",
        texto:
          "Pueblos forjados por inviernos largos y montañas grises: Rígvorn, Vardhenn, Braegard y Kuldren. Valoran la familia, la palabra dada, el sacrificio y la protección de los débiles. La instrucción militar se hace sin ruido: no se explica, se muestra.",
      },
      {
        nombre: "Rígvorn",
        texto:
          "El pueblo del río helado. Sus casas, fuertes, están construidas una junto a otra, como si se negaran a soportar el viento por separado. Cada noche se enciende una pequeña llama junto a la puerta de cada casa, para guiar a quien camina en la oscuridad y para que quien vuelve vea que le esperan.",
      },
      {
        nombre: "Vardhenn",
        texto:
          "El pueblo de las grandes llanuras y los jinetes. Dicen que, al cabalgar, hombre y caballo comparten un solo corazón. Al beber, la primera parte de la copa se vierte en el suelo por los que no están.",
      },
      {
        nombre: "Braegard",
        texto:
          "El pueblo de las montañas del oeste, de mineros y forjadores. Sus armas y armaduras son muy valoradas en todo el Norte, y encienden fuegos visibles desde muy lejos cuando hay peligro.",
      },
      {
        nombre: "Kuldren",
        texto:
          "El pueblo de las costas del Norte, donde las olas golpean acantilados interminables. Sus barcos no temen a la tormenta, y su cultura, tan dura como la del resto del Norte, mira más hacia fuera.",
      },
      {
        nombre: "Las Tierras del Centro",
        texto:
          "Cruce entre el Norte, el Sur y el Este, donde conviven costumbres de todos lados: aceite del Sur y sal del Norte en la misma alacena. Quien ha estado cerca de criaturas de la Sombra lleva un nudo de junco atado a la muñeca para que no encuentren el camino de vuelta.",
      },
      {
        nombre: "El Sur y Kaldareth",
        texto:
          "Valles fértiles, olivares y una capital amurallada cuyas murallas dicen quiénes son, no a quién temen. Su gente vive en público y canta hasta el amanecer. Al sentarse en mesa ajena, apoyan la mano abierta sobre la mesa un instante: manos vacías, sin deuda y sin trampa.",
      },
      {
        nombre: "El Este y Varentis",
        texto:
          "Ciudades portuarias, un Mar Interior que es más carretera que frontera y una capital caótica, Varentis. Cuando llega una delegación, el anfitrión pone sobre la mesa un documento vacío: aquí habrá algo escrito cuando terminemos. Este pueblo todavía no aparece en esta historia.",
      },
    ],
  },
  {
    id: "razas",
    titulo: "Las razas",
    entradas: [
      {
        nombre: "Los Hombres",
        texto:
          "Habitan el norte, el sur, el este y el centro. No tienen la longevidad de los Lumien ni el don del Umbral de los Sacrum, pero sí la capacidad de levantarse después de la pérdida. Son la primera línea de resistencia frente a la Sombra.",
      },
      {
        nombre: "Los Lumien",
        texto:
          "Raza antigua ligada a la luz, de piel pálida con un tono plateado. Viven muchísimo y mueren de forma natural solo cuando sienten que su propósito ha terminado. Sus ciudades, crecidas entre los árboles, no figuran en ningún mapa. Tienen cuatro clases: Luminaria (sanadores), Claravida (guardianes del equilibrio natural), Escuderos de Bruma (protectores ágiles) y Guardaclaros (guerreros que viajan y ayudan a las demás razas).",
      },
      {
        nombre: "Los Sacrum",
        texto:
          "Raza antigua de piel cenicienta y ojos ámbar. Forman familias y comunidades que sí aparecen en los mapas. Algunos reciben el Llamado y siguen una Senda: Guardianes del Umbral, Custodios del Eco, Vigías de Ceniza o Voces del Llamado. «No escuches para encontrar tu grandeza. Escucha para encontrar aquello que el mundo necesita de ti.»",
      },
    ],
  },
];

// Una secuencia de verdad: el día en Terra Oblita.
export const HORAS = [
  ["Alba", "el amanecer, cuando la luz empieza a nacer"],
  ["Tercera Luz", "media mañana"],
  ["Cenit", "mediodía, con el sol en lo más alto"],
  ["Luz Larga", "la tarde, cuando las sombras se alargan"],
  ["Atardecer", "el momento en que los Lumien se detienen y miran al este"],
  ["Hora Quieta", "la noche avanzada, cuando la oscuridad pesa más"],
];
