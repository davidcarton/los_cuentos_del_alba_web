# Los Cuentos del Alba — Web

Web de lanzamiento de la novela *Los Cuentos del Alba — Guardianes del Alba* (Terra Oblita). Su trabajo es llevar al visitante a comprar el libro en Amazon, sin desvelar a los protagonistas.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run lint
npm run build    # genera dist/
```

React 19 + Vite 7 + react-router-dom 7 (HashRouter). Sin TypeScript ni Tailwind. Las fuentes (Literata, Marcellus) se sirven desde el propio paquete con `@fontsource`; no hay peticiones a Google Fonts.

## Despliegue

GitHub Pages, por GitHub Actions, en cada push a `main`. `vite.config.js` fija `base: "/los_cuentos_del_alba_web/"`.

## Boletín (opcional)

El formulario de correo solo se muestra si en la compilación existe `VITE_BOLETIN_URL` (endpoint que acepte un POST JSON con `{ email }`, por ejemplo Formspree). Sin esa variable no aparece, para no simular un envío que no ocurre.

Estructura, decisiones de diseño y pendientes: [`LOS_CUENTOS_DEL_ALBA.md`](./LOS_CUENTOS_DEL_ALBA.md).
