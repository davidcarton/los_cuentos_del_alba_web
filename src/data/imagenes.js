// Todas las imágenes del libro viven en src/assets/img. `img("arkenor")` devuelve la URL
// ya procesada por Vite; `img("arkenor-sm")` la versión pequeña para tarjetas.
const archivos = import.meta.glob("../assets/img/*.jpg", {
  eager: true,
  import: "default",
});

export function img(nombre) {
  const url = archivos[`../assets/img/${nombre}.jpg`];
  if (!url) throw new Error(`Falta la imagen ${nombre}.jpg`);
  return url;
}
