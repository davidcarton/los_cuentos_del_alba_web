import chico from "../assets/ui/simbolo-192.png";
import medio from "../assets/ui/simbolo-420.webp";

const FUENTES = {
  chico: { src: chico, w: 120, h: 192 },
  medio: { src: medio, w: 420, h: 671 },
};

// Símbolo de los Guardianes del Alba, creado por el autor: espada, alas de llama y círculo solar.
// Solo se usa como logotipo; el libro no lo nombra, así que la web no lo explica.
export function Simbolo({ tam = "chico", className = "", titulo }) {
  const { src, w, h } = FUENTES[tam];
  return (
    <img
      className={`simbolo simbolo--${tam} ${className}`}
      src={src}
      width={w}
      height={h}
      alt={titulo ?? ""}
      decoding="async"
      loading={tam === "chico" ? "eager" : "lazy"}
    />
  );
}
